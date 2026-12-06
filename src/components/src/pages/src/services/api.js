const API_URL = "https://api.example.com";

export async function getData() {
  const response = await fetch(API_URL);
  return response.json();
}
