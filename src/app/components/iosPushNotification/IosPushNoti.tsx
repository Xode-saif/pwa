// 'use client'
// import { useEffect, useState } from "react"
// // import {PushNotificationManager} from "../nofitaction/PushNotification"

// export function InstallPrompt() {
//   const [deferredPrompt, setDeferredPrompt] = useState<any>(null)
//   const [isIOS, setIsIOS] = useState(false)
//   const [isStandalone, setIsStandalone] = useState(false)
 
//   useEffect(() => {
//     setIsIOS(
//       /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream
//     )
    
//     //detects if already installed
//     setIsStandalone(window.matchMedia('(display-mode: standalone)').matches)

//     // Listen for beforeinstallprompt event
//     const handleBeforeInstallPrompt = (e: Event) => {
//         console.log("this is called")
//         console.log("this is e",e)
//       e.preventDefault()
//       setDeferredPrompt(e) // Save event so we can trigger it later
//     }
//     window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt)
//     return () => {
//       window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt)
//     }
//   }, [])
 
//   if (isStandalone) {
//     return null // Don't show install button if already installed
//   }

//   const handleInstallClick = async () => {
//     console.log(deferredPrompt)
//     if (deferredPrompt) {
//       deferredPrompt.prompt()
//       const { outcome } = await deferredPrompt.userChoice
//       console.log(`User response to install: ${outcome}`)
//       setDeferredPrompt(null) // Reset prompt
//     }
//   }
//   return (
//     <div>
//       <h3>Install App</h3>
//       <button onClick={handleInstallClick}>Add to Home Screen</button>
//       {isIOS && (
//         <p>
//           To install this app on your iOS device, tap the share button
//           <span role="img" aria-label="share icon">
//             {' '}
//             ⎋{' '}
//           </span>
//           and then &quot;Add to Home Screen&quot;
//           <span role="img" aria-label="plus icon">
//             {' '}
//             ➕{' '}
//           </span>
//           .
//         </p>
//       )}
//     </div>
//   )
// }
 
// // export default function Page() {
// //   return (
// //     <div>
// //       <PushNotificationManager />
// //       <InstallPrompt />
// //     </div>
// //   )
// // }