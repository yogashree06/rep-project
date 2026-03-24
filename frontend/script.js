document.getElementById("fetchBtn").addEventListener("click", async () => {
  try {
    const response = await fetch("http://localhost:5000/api/message"); // backend API
    const data = await response.json();
    document.getElementById("output").textContent = data.message;
  } catch (error) {
    document.getElementById("output").textContent = "Error connecting to backend 😢";
    console.error(error);
  }
});
