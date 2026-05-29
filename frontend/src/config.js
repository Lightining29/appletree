// Dynamically resolve API base URL:
// - In development, use the current browser hostname with backend port 5000
// - This ensures the app works via localhost, LAN IP, or Tailscale IP
const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  `${window.location.protocol}//${window.location.hostname}:5000`;

export default API_BASE_URL;
