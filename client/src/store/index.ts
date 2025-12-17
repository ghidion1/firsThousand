import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { OnboardingData, CVData, InterviewProgress, SkillProgress, UserProgress } from '@shared/schema';

interface OnboardingState {
  currentStep: number;
  totalSteps: number;
  data: Partial<OnboardingData>;
  completed: boolean;
}

const initialOnboardingState: OnboardingState = {
  currentStep: 1,
  totalSteps: 4,
  data: {},
  completed: false,
};

const onboardingSlice = createSlice({
  name: 'onboarding',
  initialState: initialOnboardingState,
  reducers: {
    setCurrentStep: (state, action: PayloadAction<number>) => {
      state.currentStep = action.payload;
    },
    nextStep: (state) => {
      if (state.currentStep < state.totalSteps) {
        state.currentStep += 1;
      }
    },
    prevStep: (state) => {
      if (state.currentStep > 1) {
        state.currentStep -= 1;
      }
    },
    updateOnboardingData: (state, action: PayloadAction<Partial<OnboardingData>>) => {
      state.data = { ...state.data, ...action.payload };
    },
    completeOnboarding: (state) => {
      state.completed = true;
    },
    resetOnboarding: (state) => {
      state.currentStep = 1;
      state.data = {};
      state.completed = false;
    },
  },
});

interface AppState {
  sidebarCollapsed: boolean;
  currentLanguage: string;
  theme: 'light' | 'dark';
}

const getInitialTheme = (): 'light' | 'dark' => {
  try {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved === 'dark' || saved === 'light') {
        return saved;
      }
      if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    }
  } catch {
    // localStorage or matchMedia unavailable
  }
  return 'light';
};

const initialAppState: AppState = {
  sidebarCollapsed: false,
  currentLanguage: 'en',
  theme: getInitialTheme(),
};

const appSlice = createSlice({
  name: 'app',
  initialState: initialAppState,
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },
    setSidebarCollapsed: (state, action: PayloadAction<boolean>) => {
      state.sidebarCollapsed = action.payload;
    },
    setLanguage: (state, action: PayloadAction<string>) => {
      state.currentLanguage = action.payload;
    },
    setTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
      state.theme = action.payload;
    },
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },
  },
});

interface UserDataState {
  progress: UserProgress | null;
  cvData: CVData | null;
  interviewProgress: InterviewProgress | null;
  skillProgress: SkillProgress | null;
}

const initialUserDataState: UserDataState = {
  progress: null,
  cvData: null,
  interviewProgress: null,
  skillProgress: null,
};

const userDataSlice = createSlice({
  name: 'userData',
  initialState: initialUserDataState,
  reducers: {
    setUserProgress: (state, action: PayloadAction<UserProgress>) => {
      state.progress = action.payload;
    },
    setCvData: (state, action: PayloadAction<CVData>) => {
      state.cvData = action.payload;
    },
    setInterviewProgress: (state, action: PayloadAction<InterviewProgress>) => {
      state.interviewProgress = action.payload;
    },
    setSkillProgress: (state, action: PayloadAction<SkillProgress>) => {
      state.skillProgress = action.payload;
    },
  },
});

export const store = configureStore({
  reducer: {
    onboarding: onboardingSlice.reducer,
    app: appSlice.reducer,
    userData: userDataSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const { setCurrentStep, nextStep, prevStep, updateOnboardingData, completeOnboarding, resetOnboarding } = onboardingSlice.actions;
export const { toggleSidebar, setSidebarCollapsed, setLanguage, setTheme, toggleTheme } = appSlice.actions;
export const { setUserProgress, setCvData, setInterviewProgress, setSkillProgress } = userDataSlice.actions;
