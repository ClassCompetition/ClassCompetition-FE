import { create } from 'zustand'

export const usePredictionStore = create((set) => ({
  selectedTeam: null,
  betAmount: '',
  isSubmitting: false,
  submitted: false,

  setSelectedTeam: (team) => set({ selectedTeam: team }),
  setBetAmount: (amount) => set({ betAmount: amount }),

  submitPrediction: async (matchData) => {
    set({ isSubmitting: true })

    // Simulate API call
    console.log('Submitting prediction:', {
      matchId: matchData.id,
      team:
        usePredictionStore.getState().selectedTeam === 'A'
          ? matchData.teamA.name
          : matchData.teamB.name,
      amount: usePredictionStore.getState().betAmount,
    })

    await new Promise((resolve) => setTimeout(resolve, 1000))

    set({ submitted: true, isSubmitting: false })
  },

  reset: () =>
    set({
      selectedTeam: null,
      betAmount: '',
      isSubmitting: false,
      submitted: false,
    }),
}))
