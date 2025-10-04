import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

const Pricing = () => {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32">
      <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
        <div className="space-y-3">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">
            The Right Price for You, Whoever You Are
          </h2>
          <p className="mx-auto max-w-[600px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
            We have a plan for everyone. Whether you're just getting started or you're a seasoned pro, we've got you
            covered.
          </p>
        </div>
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Free</CardTitle>
              <CardDescription>
                For hobbyists and side-projects. Get started for free.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="text-4xl font-bold">$0</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">/ month</div>
              </div>
              <ul className="grid gap-2 text-left">
                <li>
                  <Check className="mr-2 inline-block h-4 w-4" />
                  1 project
                </li>
                <li>
                  <Check className="mr-2 inline-block h-4 w-4" />
                  1 user
                </li>
                <li>
                  <Check className="mr-2 inline-block h-4 w-4" />
                  Community support
                </li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full">Get Started</Button>
            </CardFooter>
          </Card>
          <Card className="border-2 border-gray-900 dark:border-gray-50">
            <CardHeader>
              <CardTitle>Pro</CardTitle>
              <CardDescription>
                For professional developers and small teams.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="text-4xl font-bold">$20</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">/ month</div>
              </div>
              <ul className="grid gap-2 text-left">
                <li>
                  <Check className="mr-2 inline-block h-4 w-4" />
                  Unlimited projects
                </li>
                <li>
                  <Check className="mr-2 inline-block h-4 w-4" />
                  5 users
                </li>
                <li>
                  <Check className="mr-2 inline-block h-4 w-4" />
                  Priority support
                </li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full">Get Started</Button>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Enterprise</CardTitle>
              <CardDescription>
                For large teams and organizations.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="text-4xl font-bold">Custom</div>
              </div>
              <ul className="grid gap-2 text-left">
                <li>
                  <Check className="mr-2 inline-block h-4 w-4" />
                  Unlimited projects
                </li>
                <li>
                  <Check className="mr-2 inline-block h-4 w-4" />
                  Unlimited users
                </li>
                <li>
                  <Check className="mr-2 inline-block h-4 w-4" />
                  24/7 support
                </li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full">Contact Us</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Pricing;