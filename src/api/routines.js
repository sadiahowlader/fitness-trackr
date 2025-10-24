const API = import.meta.env.VITE_API;

/** Fetches an array of routines from the API. */
export async function getRoutines() {
  try {
    console.log("Fetching routines from API...");
    const response = await fetch(API + "/routines");
    const result = await response.json();
    console.log("Got routines:", result);
    return result;
  } catch (e) {
    console.error("Error fetching routines:", e);
    return [];
  }
}

/**
 * Sends a new routine to the API to be created.
 * A valid token is required.
 */
export async function createRoutine(token, routine) {
  if (!token) {
    throw Error("You must be signed in to create a routine.");
  }

  console.log("Creating routine:", routine);
  
  const response = await fetch(API + "/routines", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
    },
    body: JSON.stringify(routine),
  });

  if (!response.ok) {
    const result = await response.json();
    console.error("Failed to create routine:", result);
    throw Error(result.message);
  }

  const result = await response.json();
  console.log("Routine created successfully:", result);
  return result;
}

/**
 * Requests the API to delete the routine with the given ID.
 * A valid token is required.
 */
export async function deleteRoutine(token, id) {
  if (!token) {
    throw Error("You must be signed in to delete a routine.");
  }

  // Maybe should add more validation here?
  const response = await fetch(API + "/routines/" + id, {
    method: "DELETE",
    headers: { Authorization: "Bearer " + token },
  });

  if (!response.ok) {
    const result = await response.json();
    throw Error(result.message);
  }
  
  console.log("Routine deleted successfully");
}