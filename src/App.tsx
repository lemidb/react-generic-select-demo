import { Features } from "@/components/site/features"
import { Footer } from "@/components/site/footer"
import { Header } from "@/components/site/header"
import { Hero } from "@/components/site/hero"
import { Playground } from "@/components/site/playground"
import { QuickStart } from "@/components/site/quick-start"

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <Playground />
        <QuickStart />
      </main>
      <Footer />
    </>
  )
}

export default App
