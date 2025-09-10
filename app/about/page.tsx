import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { WhatsAppOrderButton } from "@/components/whatsapp-order-button"
import { Footer } from "@/components/footer"
import { ArrowLeft, Heart, Users, Award, Leaf, ChefHat } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: "Made with Love",
      description: "Every pizza is crafted with passion and care, just like cooking for family.",
    },
    {
      icon: Leaf,
      title: "Fresh Ingredients",
      description: "We source the freshest local ingredients and make our dough daily.",
    },
    {
      icon: Users,
      title: "Family Recipes",
      description: "Traditional recipes passed down through generations of home cooking.",
    },
    {
      icon: Award,
      title: "Quality First",
      description: "We never compromise on quality - every pizza meets our high standards.",
    },
  ]

  const testimonials = [
    {
      name: "Sarah Ahmed",
      location: "Lahore",
      text: "The best homemade pizza I've ever had! You can really taste the difference when it's made with love.",
      rating: 5,
    },
    {
      name: "Muhammad Hassan",
      location: "Karachi",
      text: "Faiza's pizzas remind me of my grandmother's cooking. Authentic, fresh, and absolutely delicious.",
      rating: 5,
    },
    {
      name: "Ayesha Khan",
      location: "Islamabad",
      text: "Perfect for family dinners. The kids love it and I love that it's made with fresh, quality ingredients.",
      rating: 5,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Home</span>
              </Link>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-sm">F</span>
                </div>
                <h1 className="font-heading font-black text-xl text-foreground">{"Shaheen’s Pizza Corner 🍕"}</h1>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/menu" className="text-foreground hover:text-primary transition-colors">
                Menu
              </Link>
              <Link href="/about" className="text-primary font-semibold">
                About
              </Link>
              <WhatsAppOrderButton size="sm">Order Now</WhatsAppOrderButton>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 to-accent/5 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="mb-4 bg-accent text-accent-foreground">Our Story</Badge>
            <h1 className="font-heading font-black text-4xl md:text-6xl text-foreground mb-6 text-balance">
              {"About Shaheen’s Pizza Corner 🍕 "}
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              {
                "A journey that started in a home kitchen with a passion for authentic flavors and has grown into a mission to bring families together over delicious, homemade pizza."
              }
            </p>
          </div>
        </div>
      </section>

      {/* Faiza's Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/woman-chef-making-pizza-dough-in-kitchen-with-fres.jpg"
                alt="Shaheen in her kitchen"
                className="w-full h-auto rounded-2xl shadow-xl"
              />
            </div>
            <div>
              <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mb-6">{"Meet Shaheen"}</h2>
              <p className="text-lg text-muted-foreground mb-6">
                {
                  "Faiza's love for cooking began in her childhood, watching her mother and grandmother prepare meals that brought the whole family together. What started as helping in the kitchen grew into a deep passion for creating food that not only tastes incredible but also carries the warmth of home."
                }
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                {
                  "After years of perfecting her pizza recipes and sharing them with friends and neighbors, Faiza decided to turn her passion into a mission: bringing authentic, homemade pizza to families across the city. Each pizza is made with the same care and attention she would give to her own family's meal."
                }
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                {
                  "Today, Faiza's Fresh Pizza represents more than just a business - it's a commitment to quality, authenticity, and the belief that the best meals are made with love, fresh ingredients, and time-honored traditions."
                }
              </p>
              <div className="flex items-center gap-4">
                <ChefHat className="w-8 h-8 text-primary" />
                <div>
                  <h4 className="font-heading font-bold text-lg">15+ Years Experience</h4>
                  <p className="text-sm text-muted-foreground">Perfecting homemade recipes</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mb-4">Our Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {"These principles guide everything we do, from selecting ingredients to delivering your pizza."}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-heading font-bold text-xl mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mb-4">How We Make Our Pizza</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {"From dough to delivery, every step is carefully crafted to ensure the perfect pizza experience."}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold text-xl">
                1
              </div>
              <h3 className="font-heading font-bold text-xl mb-3">Fresh Dough Daily</h3>
              <p className="text-muted-foreground">
                {"We make our pizza dough fresh every morning using traditional techniques and high-quality flour."}
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold text-xl">
                2
              </div>
              <h3 className="font-heading font-bold text-xl mb-3">Premium Ingredients</h3>
              <p className="text-muted-foreground">
                {"Only the freshest vegetables, finest cheeses, and quality meats make it onto our pizzas."}
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold text-xl">
                3
              </div>
              <h3 className="font-heading font-bold text-xl mb-3">Baked to Perfection</h3>
              <p className="text-muted-foreground">
                {
                  "Each pizza is carefully baked in our oven until the crust is golden and the cheese is perfectly melted."
                }
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mb-4">
              What Our Customers Say
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {
                "Don't just take our word for it - hear from the families who have made us part of their dining tradition."
              }
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6">
                <CardContent className="pt-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <div key={i} className="w-5 h-5 text-yellow-400 fill-current">
                        ★
                      </div>
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">"{testimonial.text}"</p>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mb-6">
            {"Ready to Taste the Difference?"}
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            {
              "Experience the authentic flavors and homemade quality that has made us a favorite among families. Order now and taste the love in every bite."
            }
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <WhatsAppOrderButton size="lg" className="text-lg px-8" />
            <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent" asChild>
              <Link href="/menu">View Our Menu</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* WhatsApp Floating Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <WhatsAppOrderButton className="rounded-full w-14 h-14 bg-green-500 hover:bg-green-600 text-white shadow-lg">
          <Heart className="w-6 h-6" />
        </WhatsAppOrderButton>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  )
}
