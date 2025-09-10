export interface CartItem {
  id: string
  name: string
  size: "small" | "medium" | "large"
  price: number
  quantity: number
}

export function generateWhatsAppURL(
  phoneNumber: string,
  cartItems: CartItem[] = [],
  customerInfo?: { name?: string; address?: string },
): string {
  const baseURL = "https://wa.me/"
  const phone = phoneNumber.replace(/[^\d]/g, "") // Remove non-digits

  let message = "🍕 *Pizza Order from Shaheen's Pizza Corner* 🍕\n\n"

  if (cartItems.length > 0) {
    message += "*Order Details:*\n"
    let total = 0

    cartItems.forEach((item, index) => {
      const itemTotal = item.price * item.quantity
      total += itemTotal
      message += `${index + 1}. ${item.name} (${item.size})\n`
      message += `   Quantity: ${item.quantity} x Rs. ${item.price} = Rs. ${itemTotal}\n\n`
    })

    const deliveryCharges = 150
    const finalTotal = total + deliveryCharges

    message += `*Subtotal: Rs. ${total}*\n`
    message += `*Delivery Charges: Rs. ${deliveryCharges}*\n`
    message += `*Total Amount: Rs. ${finalTotal}*\n\n`
  } else {
    message += "I would like to place an order. Please share your menu and prices.\n\n"
  }

  if (customerInfo?.name) {
    message += `*Customer Name:* ${customerInfo.name}\n`
  }

  if (customerInfo?.address) {
    message += `*Delivery Address:* ${customerInfo.address}\n`
  }

  message += "\nPlease confirm the order and let me know the delivery time. Thank you! 😊"

  const encodedMessage = encodeURIComponent(message)
  return `${baseURL}${phone}?text=${encodedMessage}`
}

export function openWhatsApp(
  phoneNumber: string,
  cartItems: CartItem[] = [],
  customerInfo?: { name?: string; address?: string },
): void {
  const url = generateWhatsAppURL(phoneNumber, cartItems, customerInfo)
  window.open(url, "_blank")
}

export const SHAHEEN_PHONE = "+923708669509"
