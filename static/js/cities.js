async function loadCities() {
    const response = await fetch("/api/cities");
    return await response.json();
}