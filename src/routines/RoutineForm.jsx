import { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { createRoutine } from "../api/routines";

export default function RoutineForm({ syncRoutines }) {
  const { token } = useAuth();
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!token) {
    return (
      <section>
        <h2>Create a New Routine</h2>
        <p>You must be logged in to create a routine.</p>
      </section>
    );
  }

  const tryCreateRoutine = async (formData) => {
    setError(null);
    setIsSubmitting(true);

    const name = formData.get("name");
    const goal = formData.get("goal");

    // validate inputs
    if (!name || !goal) {
      setError("Please fill in all fields");
      setIsSubmitting(false);
      return;
    }

    try {
      console.log("Creating routine:", { name, goal });
      await createRoutine(token, { name, goal });
      syncRoutines();
      
      // Reset form - maybe there's a better way to do this?
      const form = document.querySelector('#routine-form');
      if (form) {
        form.reset();
      }
    } catch (e) {
      console.error("Failed to create routine:", e);
      setError(e.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section>
      <h2>Create a New Routine</h2>
      <form id="routine-form" action={tryCreateRoutine}>
        <div>
          <label>
            Routine Name
            <input type="text" name="name" required />
          </label>
        </div>
        <div>
          <label>
            Goal
            <textarea 
              name="goal" 
              required 
              placeholder="What's your fitness goal for this routine?" 
              rows="3"
            />
          </label>
        </div>
        <button disabled={isSubmitting}>
          {isSubmitting ? "Creating..." : "Create Routine"}
        </button>
        {error && <p style={{color: 'red', marginTop: '10px'}}>{error}</p>}
      </form>
    </section>
  );
}