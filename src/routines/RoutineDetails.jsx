import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getRoutines, deleteRoutine } from "../api/routines";
import { getActivities } from "../api/activities";
import { createSet, deleteSet } from "../api/sets";
import { useAuth } from "../auth/AuthContext";

export default function RoutineDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();

  const [routine, setRoutine] = useState(null);
  const [activities, setActivities] = useState([]);
  const [isLoading, setIsLoading] = useState(true); // different naming style
  const [error, setError] = useState(null);
  const [deleteErr, setDeleteErr] = useState(null); // shorter name
  const [addSetError, setAddSetError] = useState(null);

  // TODO: maybe refactor this later to be cleaner
  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log("Fetching routine with id:", id);
        // Get all routines and find the one we need
        const routinesData = await getRoutines();
        const foundRoutine = routinesData.find(r => r.id === parseInt(id));
        
        if (!foundRoutine) {
          setError("Routine not found");
          return;
        }
        
        setRoutine(foundRoutine);
        
        // Get activities for the dropdown
        const activitiesData = await getActivities();
        setActivities(activitiesData);
      } catch (e) {
        console.error("Error loading data:", e);
        setError(e.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const deleteRoutineHandler = async () => {
    setDeleteErr(null);
    
    // confirm deletion
    const confirmed = confirm("Delete this routine?");
    if (!confirmed) return;

    try {
      await deleteRoutine(token, id);
      navigate("/routines");
    } catch (e) {
      setDeleteErr(e.message);
    }
  };

  const handleAddSet = async (formData) => {
    setAddSetError(null);

    const activityId = parseInt(formData.get("activityId"));
    const count = parseInt(formData.get("count"));

    try {
      await createSet(token, {
        activityId,
        routineId: parseInt(id),
        count
      });
      
      // Refresh routine data - might be inefficient but works
      const routinesData = await getRoutines();
      const updatedRoutine = routinesData.find(r => r.id === parseInt(id));
      setRoutine(updatedRoutine);
      
      // Reset form
      document.querySelector('#set-form').reset();
    } catch (e) {
      setAddSetError(e.message);
    }
  };

  // Delete set function
  const removeSet = async (setId) => {
    try {
      await deleteSet(token, setId);
      
      // Refresh routine data
      const routinesData = await getRoutines();
      const updatedRoutine = routinesData.find(r => r.id === parseInt(id));
      setRoutine(updatedRoutine);
    } catch (e) {
      console.error("Error deleting set:", e.message);
      // Maybe should show error to user but whatever
    }
  };

  if (isLoading) return <p>Loading routine...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!routine) return <p>Routine not found</p>;

  return (
    <>
      <h1>{routine.name}</h1>
      <p><strong>Goal:</strong> {routine.goal}</p>
      <p><strong>Created by:</strong> {routine.creatorName}</p>
      
      {token && (
        <>
          <button onClick={deleteRoutineHandler}>Delete Routine</button>
          {deleteErr && <p style={{color: 'red'}}>{deleteErr}</p>}
        </>
      )}

      <section>
        <h2>Sets</h2>
        {routine.sets && routine.sets.length > 0 ? (
          <ul>
            {routine.sets.map((set) => (
              <li key={set.id}>
                <p><strong>Activity:</strong> {set.name}</p>
                <p><strong>Reps:</strong> {set.count}</p>
                {token && (
                  <button onClick={() => removeSet(set.id)}>Delete Set</button>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p>No sets added yet. Add your first set below!</p>
        )}
      </section>

      {token && (
        <section>
          <h2>Add a Set</h2>
          <form id="set-form" action={handleAddSet}>
            <label>
              Activity
              <select name="activityId" required>
                <option value="">Select an activity</option>
                {activities.map((activity) => (
                  <option key={activity.id} value={activity.id}>
                    {activity.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Number of Reps
              <input type="number" name="count" min="1" required />
            </label>
            <button>Add Set</button>
            {addSetError && <p style={{color: 'red'}}>{addSetError}</p>}
          </form>
        </section>
      )}
    </>
  );
}