import { useEffect } from "react";
import { Layout } from "@/components/layout";
import { useUserProfile, useUpdateProfile } from "@/hooks/use-shop";
import { useToast } from "@/hooks/use-toast";
import { getSessionId } from "@/lib/session";
import { useForm } from "react-hook-form";

type ProfileFormData = {
  name: string;
  email: string;
  preferredStyles: string;
  preferredColors: string;
  gender: string;
  size: string;
  budget: string;
};

export default function Profile() {
  const { data: profile, isLoading } = useUserProfile();
  const { mutate: updateProfile, isPending } = useUpdateProfile();
  const { toast } = useToast();

  const { register, handleSubmit, reset } = useForm<ProfileFormData>({
    defaultValues: {
      name: "",
      email: "",
      preferredStyles: "",
      preferredColors: "",
      gender: "",
      size: "",
      budget: ""
    }
  });

  useEffect(() => {
    if (profile) {
      reset({
        name: profile.name || "",
        email: profile.email || "",
        preferredStyles: profile.preferredStyles?.join(", ") || "",
        preferredColors: profile.preferredColors?.join(", ") || "",
        gender: profile.gender || "",
        size: profile.size || "",
        budget: profile.budget || ""
      });
    }
  }, [profile, reset]);

  const onSubmit = (data: ProfileFormData) => {
    updateProfile({
      data: {
        sessionId: getSessionId(),
        name: data.name,
        email: data.email,
        preferredStyles: data.preferredStyles.split(",").map(s => s.trim()).filter(Boolean),
        preferredColors: data.preferredColors.split(",").map(s => s.trim()).filter(Boolean),
        gender: data.gender,
        size: data.size,
        budget: data.budget
      }
    }, {
      onSuccess: () => {
        toast({ title: "Profile Updated", description: "Your style preferences have been saved." });
      }
    });
  };

  if (isLoading) return <Layout><div className="flex-grow flex items-center justify-center"><div className="w-8 h-8 border-4 border-secondary border-t-transparent rounded-full animate-spin"></div></div></Layout>;

  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="mb-12">
          <h1 className="font-serif text-4xl mb-4">Client Profile</h1>
          <p className="text-muted-foreground font-light">
            Manage your personal details and style preferences to receive better recommendations from our AI Stylist.
          </p>
        </div>

        <div className="bg-card border border-border/50 p-8 shadow-sm">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            
            <div className="space-y-6">
              <h2 className="text-lg font-serif border-b border-border/50 pb-2">Personal Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest mb-2 text-muted-foreground">Full Name</label>
                  <input {...register("name")} className="w-full border border-border/50 bg-transparent px-4 py-3 focus:outline-none focus:border-foreground transition-colors" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest mb-2 text-muted-foreground">Email</label>
                  <input type="email" {...register("email")} className="w-full border border-border/50 bg-transparent px-4 py-3 focus:outline-none focus:border-foreground transition-colors" />
                </div>
              </div>
            </div>

            <div className="space-y-6 pt-4">
              <h2 className="text-lg font-serif border-b border-border/50 pb-2">Style Preferences</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest mb-2 text-muted-foreground">Department</label>
                  <select {...register("gender")} className="w-full border border-border/50 bg-background px-4 py-3 focus:outline-none focus:border-foreground transition-colors appearance-none rounded-none">
                    <option value="">Select...</option>
                    <option value="women">Womenswear</option>
                    <option value="men">Menswear</option>
                    <option value="unisex">Unisex / Both</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest mb-2 text-muted-foreground">Standard Size</label>
                  <select {...register("size")} className="w-full border border-border/50 bg-background px-4 py-3 focus:outline-none focus:border-foreground transition-colors appearance-none rounded-none">
                    <option value="">Select...</option>
                    <option value="XS">XS</option>
                    <option value="S">S</option>
                    <option value="M">M</option>
                    <option value="L">L</option>
                    <option value="XL">XL</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest mb-2 text-muted-foreground">Preferred Styles (comma separated)</label>
                <input 
                  {...register("preferredStyles")} 
                  placeholder="e.g. Minimalist, Avant-garde, Classic, Streetwear"
                  className="w-full border border-border/50 bg-transparent px-4 py-3 focus:outline-none focus:border-foreground transition-colors" 
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest mb-2 text-muted-foreground">Preferred Colors (comma separated)</label>
                <input 
                  {...register("preferredColors")} 
                  placeholder="e.g. Black, Neutrals, Earth tones, Navy"
                  className="w-full border border-border/50 bg-transparent px-4 py-3 focus:outline-none focus:border-foreground transition-colors" 
                />
              </div>
            </div>

            <div className="pt-6">
              <button 
                type="submit" 
                disabled={isPending}
                className="bg-primary text-primary-foreground px-10 py-4 text-sm uppercase tracking-widest font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50"
              >
                {isPending ? "Saving..." : "Save Preferences"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}
