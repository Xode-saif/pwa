'use server'
 
import webpush from 'web-push'
import fs from 'fs/promises'
import path from 'path'
const file = path.join(process.cwd(), "subscription.json")

webpush.setVapidDetails(
  'mailto:mdsaif3223@gmail.com',
  process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
  process.env.VAPID_PRIVATE_KEY!
)
 
import type { PushSubscription as WebPushSubscription } from 'web-push'

// let subscription: WebPushSubscription | null = null

export async function subscribeUser(sub: WebPushSubscription) {
  // subscription = sub
  await fs.writeFile(file, JSON.stringify(sub, null, 2))
  // In a production environment, you would want to store the subscription in a database
  // For example: await db.subscriptions.create({ data: sub })
  return { success: true }
}
 
export async function unsubscribeUser() {
  // subscription = null
   await fs.unlink(file).catch(() => {})
  // In a production environment, you would want to remove the subscription from the database
  // For example: await db.subscriptions.delete({ where: { ... } })
  return { success: true }
}
 
export async function sendNotification(message: string) {
  // if (!subscription) {
  //   throw new Error('No subscription available')
  // }
 console.log(message)
  try {
    const data = await fs.readFile(file, "utf-8")
    const subscription = JSON.parse(data)
    await webpush.sendNotification(
      subscription,
      JSON.stringify({
        title: 'Test Notification',
        body: message,
        icon: '/favicon.png',
      })
    )
    return { success: true }
  } catch (error) {
    console.error('Error sending push notification:', error)
    return { success: false, error: 'Failed to send notification' }
  }
}