
import type { ResumeData } from '../types';

// This is a global variable from the pdf.js script in index.html
declare const pdfjsLib: any;

async function parseTxtFile(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (event) => {
            resolve(event.target?.result as string);
        };
        reader.onerror = (error) => {
            reject(error);
        };
        reader.readAsText(file);
    });
}

async function parsePdfFile(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = async (event) => {
            try {
                const typedarray = new Uint8Array(event.target?.result as ArrayBuffer);
                const pdf = await pdfjsLib.getDocument(typedarray).promise;
                let textContent = '';

                for (let i = 1; i <= pdf.numPages; i++) {
                    const page = await pdf.getPage(i);
                    const text = await page.getTextContent();
                    textContent += text.items.map((item: any) => item.str).join(' ');
                    textContent += '\n'; // Add a newline between pages
                }
                resolve(textContent);
            } catch (error) {
                reject(error);
            }
        };
        reader.onerror = (error) => {
            reject(error);
        };
        reader.readAsArrayBuffer(file);
    });
}


export async function parseFiles(files: FileList): Promise<ResumeData[]> {
    const parsePromises: Promise<ResumeData>[] = Array.from(files).map(async (file) => {
        let content = '';
        if (file.type === 'application/pdf') {
            content = await parsePdfFile(file);
        } else if (file.type === 'text/plain') {
            content = await parseTxtFile(file);
        } else {
            console.warn(`Unsupported file type: ${file.name} (${file.type}). Skipping.`);
            // Or throw an error if you want to be strict
            throw new Error(`Unsupported file type: ${file.name}`);
        }
        return { fileName: file.name, content };
    });
    
    return Promise.all(parsePromises);
}
