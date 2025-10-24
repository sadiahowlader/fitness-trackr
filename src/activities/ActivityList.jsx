import { Link } from "react-router-dom";

export default function ActivityList({ activities, syncActivities }) {
  console.log("Rendering ActivityList with", activities.length, "activities");
  
  // Check if activities array is empty
  if (activities.length === 0) {
    return <p>No activities found. Create one!</p>;
  }

  return (
    <ul>
      {activities.map((activity) => (
        <ActivityListItem
          key={activity.id}
          activity={activity}
          syncActivities={syncActivities}
        />
      ))}
    </ul>
  );
}

function ActivityListItem({ activity }) {
  // Could probably make this more efficient but it works
  const handleClick = () => {
    console.log("Clicked on activity:", activity.name);
  };

  return (
    <li>
      <Link to={`/activities/${activity.id}`} onClick={handleClick}>
        <p>{activity.name}</p>
        {/* <p>{activity.description}</p> */} {/* Maybe show description later? */}
      </Link>
    </li>
  );
}
