import requests
from colorama import init, Fore, Style

# Initialize colorama
init(autoreset=True)

def get_public_ip():
    """Fetch public IP address"""
    try:
        r = requests.get("https://api.ipify.org?format=json", timeout=10)
        return r.json().get("ip", "")
    except Exception as e:
        print(Fore.RED + f"Error getting IP: {e}")
        return ""

def geolocate_ip(ip):
    """Geolocate IP using multiple APIs with fallback"""
    # Try ipapi.co
    try:
        r = requests.get(f"https://ipapi.co/{ip}/json/", timeout=10)
        j = r.json()
        if j.get("latitude") and j.get("longitude"):
            return {
                "city": j.get("city") or "",
                "region": j.get("region") or "",
                "country": j.get("country_name") or "",
                "lat": j.get("latitude"),
                "lon": j.get("longitude")
            }
    except Exception as e:
        print(Fore.YELLOW + f"ipapi.co failed: {e}")

    # Fallback to ipwhois.app
    try:
        r = requests.get(f"https://ipwhois.app/json/{ip}", timeout=10)
        j = r.json()
        return {
            "city": j.get("city") or "",
            "region": j.get("region") or "",
            "country": j.get("country") or "",
            "lat": j.get("latitude") or "",
            "lon": j.get("longitude") or ""
        }
    except Exception as e:
        print(Fore.YELLOW + f"ipwhois.app failed: {e}")
        return {"city": "", "region": "", "country": "", "lat": "", "lon": ""}

def fetch_weather_ascii(lat, lon, units="u"):
    """Fetch ASCII weather from wttr.in"""
    if not lat or not lon:
        return Fore.RED + "Could not fetch weather (location unknown)."
    try:
        url = f"https://wttr.in/{lat},{lon}?{units}"
        r = requests.get(url, timeout=15)
        return r.text
    except Exception as e:
        return Fore.RED + f"Error fetching weather: {e}"

def main():
    ip = get_public_ip()
    print(Fore.YELLOW + f"Public IP: {ip}")

    loc = geolocate_ip(ip)
    print(Fore.GREEN + f"Location: {loc['city']}, {loc['region']}, {loc['country']}")

    weather = fetch_weather_ascii(loc["lat"], loc["lon"])
    print(weather)

if __name__ == "__main__":
    main()
