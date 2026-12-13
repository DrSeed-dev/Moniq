// src/App.tsx
//
// Two providers wrap the whole app:
//
//   MotionConfig reducedMotion="user"
//     Respects the visitor's OS "reduce motion" setting. When it is on, Framer
//     Motion switches off transform and layout animations (sliding, scaling,
//     the nav pill) and keeps simple fades. One line gives every animation in
//     the project this behaviour.
//
//   ToastProvider
//     Lets any component call useToast() to show a notification.

import { MotionConfig } from 'framer-motion'
import { ToastProvider } from '@/components/ui/Toast'
import { LandingPage } from '@/pages/LandingPage'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <LandingPage />
      </ToastProvider>
    </MotionConfig>
  )
}

export default App
