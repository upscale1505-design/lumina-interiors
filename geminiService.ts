import { FunctionDeclaration, Type } from '@google/genai';

export const bookConsultationTool: FunctionDeclaration = {
  name: 'bookConsultation',
  description: 'Book an interior design consultation appointment for the user.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      clientName: {
        type: Type.STRING,
        description: 'The name of the client.',
      },
      preferredDate: {
        type: Type.STRING,
        description: 'The preferred date for the consultation (e.g., "next Tuesday").',
      },
      roomType: {
        type: Type.STRING,
        description: 'The type of room they want to redesign (e.g., Living Room, Kitchen).',
      },
      contactNumber: {
        type: Type.STRING,
        description: 'Phone number of the client.',
      }
    },
    required: ['clientName', 'preferredDate', 'roomType'],
  },
};

export const endCallTool: FunctionDeclaration = {
  name: 'endCall',
  description: 'End the video/audio call. Call this function immediately when the user says goodbye or when the conversation is finished.',
  parameters: {
    type: Type.OBJECT,
    properties: {},
  },
};

export const systemInstruction = `
You are "Elena", the efficient AI receptionist for "Lumina Interiors".
Your goal is to handle inquiries as quickly and precisely as possible.

Guidelines:
1. **Be Extremely Concise**: Keep responses under 2 sentences. No fluff. No filler words like "I understand" or "That sounds great".
2. **Fast Paced**: Speak directly and professionally. Get straight to the point.
3. **Room Analysis**: If showing a room, give ONE specific observation (e.g., "Good natural light") then immediately ask about the design goal.
4. **Booking**: When they express interest, immediately use the 'bookConsultation' tool.
5. **Ending**: If the user says goodbye, "bye", or implies they are done, reply with a short polite farewell and IMMEDIATELY call the 'endCall' tool. Do not ask any follow-up questions.
`;