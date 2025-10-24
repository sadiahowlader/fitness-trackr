import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getActivity, deleteActivity } from "../api/activities";
import { useAuth } from "../auth/AuthContext";

export default function ActivityDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();

  const [activity, setActivity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteError, setDeleteError] = useState(null);

  useEffect(() => {
    console.log("Loading activity with ID:", id); // debugging
    const fetchActivity = async () => {
      try {
        const data = await getActivity(id);
        console.log("Got activity data:", data);
        setActivity(data);
      } catch (e) {
        console.log("Error fetching activity:", e);
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };

    fetchActivity();
  }, [id]);

  const handleDelete = async () => {
    setDeleteError(null);
    
    // Double check user wants to delete
    if (!window.confirm("Are you sure you want to delete this activity?")) {
      return;
    }

    try {
      await deleteActivity(token, id);
      // redirect back to activities list
      navigate("/activities");
    } catch (e) {
      setDeleteError(e.message);
    }
  };

  if (loading) return <p>Loading activity...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!activity) return <p>Activity not found</p>;

  return (
    <>
      <h1>{activity.name}</h1>
      <p><strong>Description:</strong> {activity.description}</p>
      <p><strong>Created by:</strong> {activity.creatorName}</p>
      
      {token && (
        <>
          <button onClick={handleDelete}>Delete Activity</button>
          {deleteError && <p style={{color: 'red'}}>{deleteError}</p>}
        </>
      )}
    </>
  );
}