export type GenerateMockupRequest = {
  mockupType: string;
  image: File;
};

export type GenerateMockupResponse = {
  imageUrl: string;
};

export const generateMockup = async (data: GenerateMockupRequest): Promise<GenerateMockupResponse> => {
  try {
    console.log('FAKE API CALLED', data);

    return new Promise((resolve, reject) => {
      setTimeout(() => {
        //  Error Sim
        const shouldFail = Math.random() < 0.2;
        console.log(shouldFail);
        if (shouldFail) {
          reject(new Error('Mockup generation failed'));
          return;
        }

        resolve({
          imageUrl: URL.createObjectURL(data.image),
        });
      }, 1500);
    });
  } catch (error) {
    console.error('Service error:', error);
    throw error;
  }
};
