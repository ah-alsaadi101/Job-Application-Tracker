import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-between p-24 bg-white">
      <main className="flex w-full flex-1 flex-col items-center justify-center text-center">
        {/*Hero section*/}
        <section className="container mx-auto px-4 py-32">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-black mb-6 text-4xl font-bold">
              A better way to track your job applications
            </h1>
            <p className="text-muted-foreground">
              Capture, organize, and analyze your job applications in one place.
            </p>
            <div className="flex flex-col items-center gap-4">
              <Link href="/sign-up" className="w-full sm:w-auto">
                <Button size="lg" className="h-12 px-8 text-lg font-medium">
                  Get Started For Free <ArrowRight className="ml-2" />
                </Button>
              </Link>

              <p className="text-sm text-muted-foreground">
                free forever, no credit card required
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
