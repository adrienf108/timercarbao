import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useStore = create(
  persist(
    (set, get) => ({
      // Girlfriend profile
      girlfriend: null,
      setGirlfriend: (girlfriend) => set({ girlfriend }),
      updateGirlfriend: (updates) =>
        set((state) => ({
          girlfriend: { ...state.girlfriend, ...updates }
        })),

      // Chat messages
      messages: [],
      addMessage: (message) =>
        set((state) => ({
          messages: [...state.messages, { ...message, id: Date.now(), timestamp: new Date().toISOString() }],
        })),
      clearMessages: () => set({ messages: [] }),

      // Generated photos
      photos: [],
      addPhoto: (photo) =>
        set((state) => ({
          photos: [{ ...photo, id: Date.now(), createdAt: new Date().toISOString() }, ...state.photos],
        })),
      deletePhoto: (id) =>
        set((state) => ({
          photos: state.photos.filter((p) => p.id !== id),
        })),

      // Generated videos
      videos: [],
      addVideo: (video) =>
        set((state) => ({
          videos: [{ ...video, id: Date.now(), createdAt: new Date().toISOString() }, ...state.videos],
        })),
      deleteVideo: (id) =>
        set((state) => ({
          videos: state.videos.filter((v) => v.id !== id),
        })),

      // API Keys
      apiKeys: {
        openai: '',
        replicate: '',
        stability: '',
      },
      setApiKey: (provider, key) =>
        set((state) => ({
          apiKeys: { ...state.apiKeys, [provider]: key },
        })),

      // UI State
      isGenerating: false,
      setIsGenerating: (isGenerating) => set({ isGenerating }),

      generationProgress: 0,
      setGenerationProgress: (progress) => set({ generationProgress: progress }),

      // Theme
      theme: 'dark',
      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === 'dark' ? 'light' : 'dark',
        })),

      // Reset all data
      resetAll: () =>
        set({
          girlfriend: null,
          messages: [],
          photos: [],
          videos: [],
        }),
    }),
    {
      name: 'ai-girlfriend-storage',
    }
  )
);
