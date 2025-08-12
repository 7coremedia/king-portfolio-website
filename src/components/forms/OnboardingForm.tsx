import * as React from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { toast } from "@/hooks/use-toast";

const FormSchema = z.object({
  brandType: z.array(z.enum(["personal", "business"])).min(1, "Select at least one"),
  stage: z.enum(["idea", "early", "established"], { required_error: "Select a stage" }),
  services: z.array(z.enum(["strategy", "logo", "identity", "social", "campaigns"]).optional()).optional(),
  timeline: z.enum(["1-3w", "1-2m", "flex"], { required_error: "Pick a timeline" }),
  vision: z.string().min(10, "Tell me a bit more about your vision"),
  email: z.string().email("Enter a valid email"),
  reference: z.any().optional(),
});

type FormValues = z.infer<typeof FormSchema>;

export default function OnboardingForm() {
  const [step, setStep] = React.useState(1);
  const total = 3;
  const form = useForm<FormValues>({ resolver: zodResolver(FormSchema), defaultValues: { brandType: [], services: [] } });

  const next = async () => {
    // simple per-step validation
    const fieldsByStep: Record<number, (keyof FormValues)[]> = {
      1: ["brandType", "stage"],
      2: ["services", "timeline"],
      3: ["vision", "email"],
    };
    const fields = fieldsByStep[step];
    const valid = await form.trigger(fields as any);
    if (valid) setStep(Math.min(total, step + 1));
  };

  const back = () => setStep(Math.max(1, step - 1));

  const onSubmit = (values: FormValues) => {
    console.log("onboarding submit", values);
    toast({
      title: "Thanks — you’re on the list",
      description: "I’ll review your brand goals and respond within 24–48 hours.",
    });
  };

  const progress = (step / total) * 100;

  return (
    <div className="mx-auto max-w-3xl rounded-xl border bg-card p-6">
      <div className="mb-4">
        <Progress value={progress} />
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          {step === 1 && (
            <div className="space-y-6 animate-enter">
              <FormField
                control={form.control}
                name="brandType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Are you building a Personal Brand or Business Brand?</FormLabel>
                    <div className="flex flex-wrap gap-4">
                      {[
                        { id: "personal", label: "Personal Brand" },
                        { id: "business", label: "Business Brand" },
                      ].map((opt) => (
                        <label key={opt.id} className="flex items-center gap-2 text-sm">
                          <Checkbox
                            checked={field.value?.includes(opt.id as any)}
                            onCheckedChange={(c) =>
                              c
                                ? field.onChange([...(field.value || []), opt.id])
                                : field.onChange((field.value || []).filter((v) => v !== opt.id))
                            }
                          />
                          {opt.label}
                        </label>
                      ))}
                    </div>
                    <FormDescription>Helps tailor strategy to your personal voice or your company’s positioning.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="stage"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>What stage is your brand at?</FormLabel>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger className="w-full md:w-72"><SelectValue placeholder="Choose a stage" /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="idea">Idea stage</SelectItem>
                        <SelectItem value="early">Early stage</SelectItem>
                        <SelectItem value="established">Established</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormDescription>This clarifies scope: naming, foundations, or full-scale refresh.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-enter">
              <FormField
                control={form.control}
                name="services"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Which services are you interested in?</FormLabel>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {[
                        { id: "strategy", label: "Brand Strategy" },
                        { id: "logo", label: "Logo Design" },
                        { id: "identity", label: "Full Brand Identity" },
                        { id: "social", label: "Social Media Branding" },
                        { id: "campaigns", label: "Marketing Campaigns" },
                      ].map((opt) => (
                        <label key={opt.id} className="flex items-center gap-2 text-sm">
                          <Checkbox
                            checked={field.value?.includes(opt.id as any)}
                            onCheckedChange={(c) =>
                              c
                                ? field.onChange([...(field.value || []), opt.id])
                                : field.onChange((field.value || []).filter((v) => v !== opt.id))
                            }
                          />
                          {opt.label}
                        </label>
                      ))}
                    </div>
                    <FormDescription>We’ll scope deliverables and timelines based on your selection.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="timeline"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>What’s your expected launch timeline?</FormLabel>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger className="w-full md:w-72"><SelectValue placeholder="Choose a timeline" /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="1-3w">1–3 weeks</SelectItem>
                        <SelectItem value="1-2m">1–2 months</SelectItem>
                        <SelectItem value="flex">Flexible</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormDescription>Accurate timelines help align resources and roadmap.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 animate-enter">
              <FormField
                control={form.control}
                name="vision"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Describe your vision or goals</FormLabel>
                    <FormControl>
                      <Textarea rows={5} placeholder="Tell me what success looks like for you…" {...field} />
                    </FormControl>
                    <FormDescription>Your goals shape the creative north star and decision-making.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid gap-6 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Contact Email</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="you@brand.com" {...field} />
                      </FormControl>
                      <FormDescription>Where I can reach you with next steps.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormItem>
                  <FormLabel>Upload any references</FormLabel>
                  <FormControl>
                    <Input type="file" accept="image/*,application/pdf" onChange={(e) => form.setValue("reference", e.target.files?.[0])} />
                  </FormControl>
                  <FormDescription>Moodboards, screenshots, or PDFs welcome.</FormDescription>
                </FormItem>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between">
            <Button type="button" variant="outline" onClick={back} disabled={step === 1}>Back</Button>
            {step < total ? (
              <Button type="button" variant="premium" onClick={next}>Next</Button>
            ) : (
              <Button type="submit" variant="premium">Submit</Button>
            )}
          </div>
        </form>
      </Form>
    </div>
  );
}
