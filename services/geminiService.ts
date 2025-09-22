
import { GoogleGenAI, Type } from "@google/genai";
import type { ResumeData, ScreeningResult } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        candidateName: { 
            type: Type.STRING,
            description: "The candidate's full name, extracted from the resume."
        },
        matchScore: { 
            type: Type.INTEGER,
            description: "A score from 0 to 100 representing how well the resume matches the job description. 100 is a perfect match."
        },
        summary: { 
            type: Type.STRING,
            description: "A concise, 2-3 sentence summary of the candidate's fit for the role, highlighting key strengths and weaknesses."
        },
        strengths: { 
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "A list of specific qualifications, skills, or experiences from the resume that strongly align with the job description."
        },
        weaknesses: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "A list of key requirements from the job description that are missing or not clearly addressed in the resume."
        },
        skillAnalysis: {
            type: Type.ARRAY,
            description: "An analysis of key skills from the job description.",
            items: {
                type: Type.OBJECT,
                properties: {
                    skill: { type: Type.STRING, description: "The skill from the job description." },
                    mentioned: { type: Type.BOOLEAN, description: "Whether the skill is mentioned in the resume." },
                    reasoning: { type: Type.STRING, description: "A brief justification for why the skill is considered mentioned or not."}
                },
                required: ["skill", "mentioned", "reasoning"],
            },
        },
    },
    required: ["candidateName", "matchScore", "summary", "strengths", "weaknesses", "skillAnalysis"],
};

async function analyseResume(jobDescription: string, resume: ResumeData): Promise<ScreeningResult> {
    const model = 'gemini-2.5-flash';

    const prompt = `
        You are an expert technical recruiter and hiring manager. Your task is to analyze the provided resume against the given job description.
        Provide a detailed, unbiased, and critical evaluation. Identify the candidate's name, calculate a match score, and detail their strengths, weaknesses, and a skill-by-skill breakdown.
        
        **Job Description:**
        ---
        ${jobDescription}
        ---
        
        **Candidate's Resume:**
        ---
        ${resume.content}
        ---

        Analyze the resume and return the analysis in the specified JSON format.
    `;

    try {
        const response = await ai.models.generateContent({
            model,
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                temperature: 0.2,
            },
        });
        
        const jsonText = response.text.trim();
        const result = JSON.parse(jsonText);
        
        return { ...result, fileName: resume.fileName };
    } catch (error) {
        console.error(`Error analyzing resume ${resume.fileName}:`, error);
        throw new Error(`Failed to get a valid analysis for resume: ${resume.fileName}. The model may have been unable to process the content.`);
    }
}

export async function screenResumes(jobDescription: string, resumes: ResumeData[]): Promise<ScreeningResult[]> {
    const screeningPromises = resumes.map(resume => analyseResume(jobDescription, resume));
    
    const results = await Promise.all(screeningPromises);
    
    return results;
}
