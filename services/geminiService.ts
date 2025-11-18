import { GoogleGenAI, Type, Part, GenerateContentResponse } from "@google/genai";
import { AnalysisResult, Recommendation } from "../types";
import { LanguageCode } from "../lib/translations";

// Initialize GoogleGenAI instance. API key is handled by environment variable.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SUPPORTED_MIME_TYPES = [
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp',
  'text/plain',
];

// Helper function to convert a File object to a GoogleGenAI.Part object.
async function fileToGenerativePart(file: File): Promise<Part> {
  const base64EncodedData = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
  return {
    inlineData: {
      data: base64EncodedData,
      mimeType: file.type,
    },
  };
}

// Define the properties for the schema separately to avoid a ReferenceError during initialization.
const analysisResultProperties = {
    projectName: { type: Type.STRING },
    industry: { type: Type.STRING },
    successScore: { type: Type.NUMBER, description: "Score from 0 to 1000 reflecting all factors. Be balanced, fact-based and constructive; lean slightly optimistic when information is neutral or incomplete." },
    summary: { type: Type.STRING, description: "A 2-3 sentence executive summary of the analysis." },
    criteria: {
        type: Type.ARRAY,
        items: {
            type: Type.OBJECT,
            properties: {
                name: { type: Type.STRING, description: "Criterion name. Use 10 comprehensive criteria: Team, Market Size & Fit, Product-Market Fit, Business Model, Competitive Advantage (Moat), Scalability, Financial Viability, Go-to-Market Strategy, Uzbekistan Market Context, and Execution Risk." },
                score: { type: Type.NUMBER, description: "Score from 0 to 100 for this criterion. Be balanced and constructive; avoid very low scores unless there is explicit evidence of serious issues." },
                weight: { type: Type.NUMBER, description: "Weight of this criterion in percentage (e.g., 20 for 20%)." },
                reasoning: { type: Type.STRING, description: "Brief, constructive reasoning for the score." },
            },
            required: ["name", "score", "weight", "reasoning"],
        },
    },
    swot: {
        type: Type.OBJECT,
        properties: {
            strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
            opportunities: { type: Type.ARRAY, items: { type: Type.STRING } },
            threats: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["strengths", "weaknesses", "opportunities", "threats"],
    },
    redFlags: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Critical issues or risks that need immediate attention." },
    recommendations: {
        type: Type.ARRAY,
        items: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING, description: "The main high-level strategic recommendation." },
                steps: { type: Type.ARRAY, items: { type: Type.STRING }, description: "A list of 3-5 concrete, actionable next steps for implementing this recommendation." },
            },
            required: ["title", "steps"],
        },
        description: "Actionable strategic recommendations. Each recommendation must be broken down into specific, actionable steps.",
    },
    competitorAnalysis: {
        type: Type.OBJECT,
        properties: {
            summary: { type: Type.STRING },
            comparison: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        feature: { type: Type.STRING },
                        userStartup: { type: Type.STRING },
                        competitors: { type: Type.STRING },
                    },
                    required: ["feature", "userStartup", "competitors"],
                },
            },
        },
        required: ["summary", "comparison"],
    },
    goToMarketStrategy: {
        type: Type.OBJECT,
        properties: {
            targetAudience: { type: Type.STRING },
            marketingChannels: { type: Type.ARRAY, items: { type: Type.STRING } },
            initialSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["targetAudience", "marketingChannels", "initialSteps"],
    },
    pitchDeckContent: {
        type: Type.ARRAY,
        items: {
            type: Type.OBJECT,
            properties: {
                slideNumber: { type: Type.NUMBER },
                title: { type: Type.STRING },
                content: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ["slideNumber", "title", "content"],
        },
    },
    financialProjections: {
        type: Type.OBJECT,
        properties: {
            summary: { type: Type.STRING },
            keyMetrics: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        metric: { type: Type.STRING },
                        value: { type: Type.STRING },
                        explanation: { type: Type.STRING },
                    },
                    required: ["metric", "value", "explanation"],
                },
            },
            revenueForecast: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        year: { type: Type.NUMBER },
                        revenue: { type: Type.STRING },
                    },
                    required: ["year", "revenue"],
                },
            },
        },
        required: ["summary", "keyMetrics", "revenueForecast"],
    },
    mvpRoadmap: {
        type: Type.OBJECT,
        properties: {
            summary: { type: Type.STRING },
            phases: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        phase: { type: Type.NUMBER },
                        title: { type: Type.STRING },
                        features: { type: Type.ARRAY, items: { type: Type.STRING } },
                        goal: { type: Type.STRING },
                    },
                    required: ["phase", "title", "features", "goal"],
                },
            },
        },
        required: ["summary", "phases"],
    },
    teamAssessment: {
        type: Type.OBJECT,
        properties: {
            summary: { type: Type.STRING },
            keyStrengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            potentialGaps: { type: Type.ARRAY, items: { type: Type.STRING } },
            recommendedHires: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["summary", "keyStrengths", "potentialGaps", "recommendedHires"],
    },
    marketAnalysis: {
        type: Type.OBJECT,
        properties: {
            summary: { type: Type.STRING },
            marketSize: {
                type: Type.OBJECT,
                properties: {
                    tam: { type: Type.STRING },
                    sam: { type: Type.STRING },
                    som: { type: Type.STRING },
                },
                required: ["tam", "sam", "som"],
            },
            trends: { type: Type.ARRAY, items: { type: Type.STRING } },
            uzbekistanContext: { type: Type.STRING },
        },
        required: ["summary", "marketSize", "trends", "uzbekistanContext"],
    },
    investorMatching: {
        type: Type.ARRAY,
        items: {
            type: Type.OBJECT,
            properties: {
                name: { type: Type.STRING },
                type: { type: Type.STRING },
                reasoning: { type: Type.STRING },
                focus: { type: Type.STRING },
            },
            required: ["name", "type", "reasoning", "focus"],
        },
    },
    moatAnalysis: {
        type: Type.OBJECT,
        properties: {
            summary: { type: Type.STRING },
            moatStrengthScore: { type: Type.NUMBER, description: "Score from 0 to 10." },
            scenarios: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        scenario: { type: Type.STRING },
                        impact: { type: Type.STRING },
                        recommendation: { type: Type.STRING },
                    },
                    required: ["scenario", "impact", "recommendation"],
                },
            },
        },
        required: ["summary", "moatStrengthScore", "scenarios"],
    },
    financialStressTest: {
        type: Type.ARRAY,
        items: {
            type: Type.OBJECT,
            properties: {
                scenario: { type: Type.STRING },
                impact: { type: Type.STRING },
                recommendation: { type: Type.STRING },
            },
            required: ["scenario", "impact", "recommendation"],
        },
    },
    benchmarking: {
        type: Type.ARRAY,
        items: {
            type: Type.OBJECT,
            properties: {
                metric: { type: Type.STRING },
                value: { type: Type.STRING },
                comparison: { type: Type.STRING },
                insight: { type: Type.STRING },
            },
            required: ["metric", "value", "comparison", "insight"],
        },
    },
    partnerRecommendations: {
        type: Type.ARRAY,
        items: {
            type: Type.OBJECT,
            properties: {
                category: { type: Type.STRING },
                partnerName: { type: Type.STRING },
                reasoning: { type: Type.STRING },
            },
            required: ["category", "partnerName", "reasoning"],
        },
    },
    grantOpportunities: {
        type: Type.ARRAY,
        items: {
            type: Type.OBJECT,
            properties: {
                name: { type: Type.STRING },
                provider: { type: Type.STRING },
                description: { type: Type.STRING },
                link: { type: Type.STRING },
            },
             required: ["name", "provider", "description", "link"],
        },
    },
    landingPageCopy: {
        type: Type.OBJECT,
        properties: {
            headline: { type: Type.STRING },
            subheadline: { type: Type.STRING },
            valueProposition: { type: Type.ARRAY, items: { type: Type.STRING } },
            callToAction: { type: Type.STRING },
        },
        required: ["headline", "subheadline", "valueProposition", "callToAction"],
    },
    contentCalendar: {
        type: Type.ARRAY,
        items: {
            type: Type.OBJECT,
            properties: {
                day: { type: Type.STRING },
                platform: { type: Type.STRING },
                postIdea: { type: Type.STRING },
                sampleCaption: { type: Type.STRING },
            },
            required: ["day", "platform", "postIdea", "sampleCaption"],
        },
    },
    leanCanvas: {
        type: Type.OBJECT,
        properties: {
            problem: { type: Type.ARRAY, items: { type: Type.STRING } },
            solution: { type: Type.ARRAY, items: { type: Type.STRING } },
            keyMetrics: { type: Type.ARRAY, items: { type: Type.STRING } },
            uniqueValueProposition: { type: Type.ARRAY, items: { type: Type.STRING } },
            unfairAdvantage: { type: Type.ARRAY, items: { type: Type.STRING } },
            channels: { type: Type.ARRAY, items: { type: Type.STRING } },
            customerSegments: { type: Type.ARRAY, items: { type: Type.STRING } },
            costStructure: { type: Type.ARRAY, items: { type: Type.STRING } },
            revenueStreams: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["problem", "solution", "keyMetrics", "uniqueValueProposition", "unfairAdvantage", "channels", "customerSegments", "costStructure", "revenueStreams"],
    },
};

// Defines the expected JSON schema for the main analysis result.
const analysisResultSchema = {
    type: Type.OBJECT,
    properties: analysisResultProperties,
    required: Object.keys(analysisResultProperties),
};

const getAnalysisPrompt = (
    lang: LanguageCode,
    projectName: string,
    industry: string,
    documentText: string,
    unsupportedFilesMessage: string
): string => {
    const langInstructions = {
        uz: {
            role: "Siz — O'zbekiston va Markaziy Osiyo bozorida tajribali ekspertlardan iborat konsortsiumsiz (VC, PM, Moliya, GTM). Vazifa: Quyidagi startapni faktlarga asoslangan, konstruktiv va amaliy yechimlarga yo'naltirilgan tahlil qilish. Baholashda balansni saqlang, ma'lumot yetarli bo'lmagan joylarda ehtiyotkorlik bilan biroz optimistik yondashing.",
            task_list: [
                "Barcha taqdim etilgan ma'lumotlarni (matn va o'qiladigan fayllar) sinchkovlik bilan tahlil qiling.",
                "Quyidagi strategik bloklarning barchasini yoritgan, amaliy tavsiyalar bilan yakunlanadigan tahlil yarating.",
                "Javobni taqdim etilgan JSON sxemasiga qat'iy mos bitta to'g'ri JSON ob'ekti sifatida qaytaring (JSONdan tashqarida matn bo'lmasin).",
                "'Success Score' va 'Criteria' ballarini balansli va konstruktiv ohangda belgilang; aniq jiddiy muammo bo'lmasa, nihoyatda past ballardan saqlaning.",
                "'Tavsiyalar' bo'limida har bir tavsiyani amaliy 3–5 qadamga bo'ling.",
                "Har bir bo'lim uchun xulosalar startap va uning bozor kontekstiga mos, amaliy va motivatsion bo'lsin.",
            ],
            output_lang: "Butun javob (JSON maydonlari ham) o'zbek (lotin) tilida bo'lsin.",
            final_instruction: "FAQAT JSON ob'ektini yarating.",
        },
        uzc: {
            role: "Сиз — Ўзбекистон ва Марказий Осиё бозорида тажрибали экспертлар консорциумисиз (VC, PM, Молия, GTM). Вазифа: Қуйидаги стартапни фактларга асосланган, конструктив ва амалиётга йўналтирилган таҳлил қилиш. Баҳолашда балансни сақланг, маълумот етарли бўлмаган жойларда эҳтиёткорлик билан бироз оптимистик ёндошинг.",
            task_list: [
                "Барча тақдим этилган маълумотларни (матн ва ўқиладиган файллар) синчковлик билан таҳлил қилинг.",
                "Қуйидаги стратегик блокларнинг барчасини қамраб олган, амалиётий тавсиялар билан якунланадиган таҳлил яратинг.",
                "Жавобни тақдим этилган JSON схемасига қатъий мувофиқ ягона тўғри JSON объекти сифатида қайтаринг (JSONдан ташқари матн бўлмасин).",
                "'Success Score' ва 'Criteria' балларини балансли ва конструктив ohangда белгиланг; аниқ жиддий муаммо бўлмаса, жуда паст баллардан сақланинг.",
                "'Тавсиялар' бўлимида ҳар бир тавсияни амалиётий 3–5 қадамга бўлинг.",
                "Ҳар бир бўлим учун хулосалар стартап ва унинг бозор контекстига мос, амалиётий ва мотивацион бўлсин.",
            ],
            output_lang: "Бутун жавоб (JSON майдонлари ҳам) ўзбек (кирилл) тилида бўлсин.",
            final_instruction: "ФАҚАТ JSON объектини яратинг.",
        },
        ru: {
            role: "Вы — консорциум экспертов (VC, PM, финансы, GTM) с опытом в Узбекистане и ЦА. Задача: выполнить факт-ориентированный, конструктивный и практичный анализ. Сохраняйте баланс; при недостатке данных оценивайте осторожно и немного оптимистично.",
            task_list: [
                "Внимательно изучите все предоставленные данные (текст и читаемые файлы).",
                "Сформируйте анализ по всем стратегическим блокам с практичными рекомендациями.",
                "Верните ответ строго в виде одного корректного JSON-объекта по предоставленной схеме (без текста вне JSON).",
                "Оценки 'Success Score' и 'Criteria' давайте в конструктивном и сбалансированном ключе; избегайте крайне низких оценок без явных оснований.",
                "В 'Рекомендациях' разбейте каждую рекомендацию на 3–5 практичных шагов.",
                "Выводы по разделам должны быть применимыми, мотивирующими и релевантными рыночному контексту стартапа.",
            ],
            output_lang: "Весь ответ (включая поля JSON) должен быть на русском языке.",
            final_instruction: "Предоставьте ТОЛЬКО JSON-объект.",
        },
        en: {
            role: "You are a consortium of experts (VC, PM, Finance, GTM) with Uzbekistan/Central Asia experience. Task: produce a fact-based, constructive and action-oriented analysis. Keep a balanced tone; when information is neutral or incomplete, default to a cautiously slightly optimistic assessment.",
            task_list: [
              "Thoroughly analyze all provided information (text and readable files).",
              "Cover all strategic blocks and end with practical recommendations.",
              "Return a single valid JSON object that strictly follows the schema (no text outside JSON).",
              "Calibrate 'Success Score' and 'Criteria' constructively and in balance; avoid extremely low scores without explicit evidence of serious issues.",
              "Break each recommendation into 3–5 concrete, actionable next steps.",
              "Make each section's insights applicable, supportive, and tailored to the startup's market context.",
            ],
            output_lang: "Your entire response, including all JSON fields, must be in English.",
            final_instruction: "Produce ONLY the JSON object.",
        },
    };

    const i = langInstructions[lang] || langInstructions.uz;

    return `
      ${i.role}

      Project Name: ${projectName}
      Industry: ${industry}

      Provided Information:
      ---
      ${documentText}
      ---
      (Additional readable documents are attached as files.)${unsupportedFilesMessage}

      Your Task:
      ${i.task_list.map((task, index) => `${index + 1}. ${task}`).join("\n")}
      7. ${i.output_lang}

      ${i.final_instruction}
    `;
}


export const analyzeStartupDocument = async (
  projectName: string,
  industry: string,
  documentText: string,
  files: File[],
  lang: LanguageCode
): Promise<Omit<AnalysisResult, 'id' | 'timestamp'>> => {
  try {
    const supportedFiles = files.filter(file => SUPPORTED_MIME_TYPES.includes(file.type));
    const unsupportedFiles = files.filter(file => !SUPPORTED_MIME_TYPES.includes(file.type));

    const fileParts = await Promise.all(supportedFiles.map(fileToGenerativePart));
    
    let unsupportedFilesMessage = '';
    if (unsupportedFiles.length > 0) {
        unsupportedFilesMessage = `\n\nPlease note: The user also uploaded the following files, but their content could not be read directly due to format limitations: ${unsupportedFiles.map(f => f.name).join(', ')}. Base your analysis on the provided text and the content of the readable files. Acknowledge this limitation if it significantly impacts the analysis.`;
    }

    const prompt = getAnalysisPrompt(lang, projectName, industry, documentText, unsupportedFilesMessage);

    const contents = { parts: [{ text: prompt }, ...fileParts] };
    
    const response: GenerateContentResponse = await ai.models.generateContent({
        model: "gemini-2.5-pro",
        contents: contents,
        config: {
          responseMimeType: "application/json",
          responseSchema: analysisResultSchema,
          temperature: 0.35,
        },
    });
    
    const jsonText = response.text;
    if (!jsonText) {
        throw new Error("API returned an empty response.");
    }

    const result: Omit<AnalysisResult, 'id' | 'timestamp'> = JSON.parse(jsonText);
    return result;

  } catch (error: any) {
    console.error("Error in analyzeStartupDocument:", error);
    if (error.message.includes("SAFETY")) {
      throw new Error("The analysis could not be completed due to safety restrictions. Please modify the input and try again.");
    }
    if (error.message.includes("Unsupported MIME type") || error.message.includes("INVALID_ARGUMENT")) {
        throw new Error("Tahlil amalga oshmadi. Ba'zi fayl turlari (masalan, DOCX, PPTX) to'g'ridan-to'g'ri tahlil uchun qo'llab-quvvatlanmaydi. Iltimos, ushbu fayllardagi matnni tavsif maydoniga ko'chiring yoki ularni PDF formatiga o'tkazing.");
    }
    throw new Error(`Failed to analyze startup document. Error: ${error.message}`);
  }
};

export const getFollowUpAnalysis = async (
  analysisResult: AnalysisResult,
  question: string,
  persona: string,
  lang: LanguageCode
): Promise<string> => {
    try {
        const langInstructions = {
            uz: `Foydalanuvchining keyingi savoliga ${persona} nuqtai nazaridan javob bering. Javobingiz o'zbek (lotin) tilida bo'lishi kerak.`,
            uzc: `Фойдаланувчининг кейинги саволига ${persona} нуқтаи назаридан жавоб беринг. Жавобингиз ўзбек (кирилл) тилида бўлиши керак.`,
            ru: `Ответьте на следующий вопрос пользователя с точки зрения ${persona}. Ваш ответ должен быть на русском языке.`,
            en: `Answer the user's follow-up question from the perspective of a ${persona}. Your response must be in English.`,
        };

        const prompt = `
        You are an AI assistant providing follow-up analysis on a startup.
        You previously conducted a detailed analysis, summarized below.
        
        Original Analysis Summary:
        ---
        Project: ${analysisResult.projectName}
        Industry: ${analysisResult.industry}
        Overall Score: ${analysisResult.successScore}/1000
        Key Summary: ${analysisResult.summary}
        Key Recommendations: ${analysisResult.recommendations.map(r => r.title).join(', ')}
        ---

        ${langInstructions[lang] || langInstructions.uz}

        User Question: "${question}"

        Your Response (as ${persona}):
        `;
        
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });
        
        return response.text;
    } catch (error: any) {
        console.error("Error in getFollowUpAnalysis:", error);
        throw new Error(`Failed to get follow-up analysis. Error: ${error.message}`);
    }
};
