// This checks if the app is online. 
// If it's online, it uses the internet address. 
// If you are working at home, it uses localhost.
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default BASE_URL;