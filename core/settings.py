from dotenv import load_dotenv
import os

load_dotenv()

if DEBUG:
    GOOGLE_MAPS_API_KEY = 'votre_clé_de_dev'  # clé de développement
else:
    GOOGLE_MAPS_API_KEY = os.environ.get('GOOGLE_MAPS_API_KEY')  # clé de production 