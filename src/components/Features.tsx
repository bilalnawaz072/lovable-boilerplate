import { Bolt, Gauge, GanttChart } from "lucide-react";

const Features = () => {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-gray-100 px-3 py-1 text-sm dark:bg-gray-800">
              Key Features
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
              Faster, better, and more reliable
            </h2>
            <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
              Our platform is designed to help you build and scale your applications with ease. We've got you covered
              from startup to enterprise.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-3 lg:gap-12">
          <div className="grid gap-1">
            <GanttChart className="h-8 w-8 text-gray-900 dark:text-gray-50" />
            <h3 className="text-xl font-bold">Scalable</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Our platform is built to scale with your business. From a few users to millions, we've got you covered.
            </p>
          </div>
          <div className="grid gap-1">
            <Gauge className="h-8 w-8 text-gray-900 dark:text-gray-50" />
            <h3 className="text-xl font-bold">Fast</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              We've optimized our platform for speed. Your users will love the experience.
            </p>
          </div>
          <div className="grid gap-1">
            <Bolt className="h-8 w-8 text-gray-900 dark:text-gray-50" />
            <h3 className="text-xl font-bold">Reliable</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Our platform is built to be reliable. We have a 99.9% uptime guarantee.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;