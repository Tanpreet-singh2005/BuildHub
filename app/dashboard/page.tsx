import CurrentProjectCard from "@/components/CurrentProjectCard";
import PostCard from "@/components/PostCard";
import UserSuggestionCard from "@/components/UserSuggestionCard";

export default function DashboardPage() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

      {/* LEFT & CENTER */}
      <div className="md:col-span-3 space-y-8">

        {/* CURRENT PROJECTS */}
        <section>
          <h2 className="text-2xl font-bold mb-4">Current Projects</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <CurrentProjectCard
              title="BuildHub Platform"
              role="Frontend Developer"
              progress="In Progress"
            />
            <CurrentProjectCard
              title="AI Study Planner"
              role="ML Contributor"
              progress="Planning Phase"
            />
          </div>
        </section>

        {/* MY POSTS */}
        <section>
          <h2 className="text-2xl font-bold mb-4">My Posts</h2>
          <div className="space-y-4">
            <PostCard
              content="Looking for a backend developer to help with Firebase integration."
              date="Posted 2 days ago"
            />
            <PostCard
              content="Sharing my experience building a project-first social platform."
              date="Posted 5 days ago"
            />
          </div>
        </section>

      </div>

      {/* RIGHT SIDEBAR */}
      <aside className="space-y-4">
        <h2 className="text-xl font-bold">People You Can Connect With</h2>

        <UserSuggestionCard
          name="Ananya Sharma"
          skill="UI/UX Designer"
        />
        <UserSuggestionCard
          name="Rohit Verma"
          skill="Backend Developer"
        />
        <UserSuggestionCard
          name="Sneha Patel"
          skill="AI/ML Enthusiast"
        />
      </aside>

    </div>
  );
}
