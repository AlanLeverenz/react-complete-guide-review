export async function fetchAvailablePlaces() {
  const response = await fetch('http://localhost:3000/places');
  const resData = await response.json();

  if (!response.ok) { // 200, 300 status code if ok, 400 500 if not
    throw new Error("Failed to fetch places");
  }

  return resData.places;

}

export async function fetchUserPlaces() {
  const response = await fetch('http://localhost:3000/user-places');
  const resData = await response.json();

  if (!response.ok) { // 200, 300 status code if ok, 400 500 if not
    throw new Error("Failed to fetch user places");
  }

  return resData.places;

}

// need to insert a key for the body content 
// (need a wrapping object around the array)
export async function updateUserPlaces(places) {
  const response = await fetch('http://localhost:3000/user-places', {
    method: 'PUT',
    body: JSON.stringify({ places }),
    headers: {
      'Content-Type': 'application/json'
    }
  });

  const resData = await response.json();

  if (!response.ok) {
    throw new Error('Failed to update user data.');
  }

  return resData.message;
}