import { WhatsAppOrderButton } from "@/components/whatsapp-order-button"
import { Phone, MapPin, Clock, Mail } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary-foreground rounded-full flex items-center justify-center">
                <span className="text-primary font-bold text-sm">F</span>
              </div>
              <h3 className="font-heading font-black text-xl">{"Shaheen’s Pizza Corner 🍕"}</h3>
            </div>
            <p className="text-primary-foreground/80 mb-4">
              {"Homemade pizzas crafted with love, fresh ingredients, and traditional recipes."}
            </p>
            <WhatsAppOrderButton
              variant="outline"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            >
              Order Now
            </WhatsAppOrderButton>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/menu"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Menu
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span className="text-primary-foreground/80">+92 370 8669509</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span className="text-primary-foreground/80">ridequreshi628@gmail.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1" />
                <span className="text-primary-foreground/80">kohsar phase 2 Food Street, Hyderabad, Pakistan</span>
              </li>
            </ul>
          </div>

          {/* Business Hours */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Business Hours</h4>
            <ul className="space-y-2">
              <li className="flex justify-between">
                <span className="text-primary-foreground/80">Monday - Friday</span>
                <span className="text-primary-foreground">11:00 AM - 11:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span className="text-primary-foreground/80">Saturday</span>
                <span className="text-primary-foreground">12:00 PM - 12:00 AM</span>
              </li>
              <li className="flex justify-between">
                <span className="text-primary-foreground/80">Sunday</span>
                <span className="text-primary-foreground">12:00 PM - 10:00 PM</span>
              </li>
            </ul>
            <div className="flex items-center gap-2 mt-4 p-3 bg-primary-foreground/10 rounded-lg">
              <Clock className="w-4 h-4" />
              <span className="text-sm">Free delivery over Rs. 130</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-primary-foreground/60 text-sm">© 2024 Shaheen Fresh Pizza. All rights reserved.</p>
          <p className="text-primary-foreground/60 text-sm mt-2 md:mt-0">Made with ❤️ for pizza lovers</p>
        </div>
      </div>
    </footer>
  )
}
