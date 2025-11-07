from bs4 import BeautifulSoup
import re

def clean_email(text: str) -> str:
    if not text:
        return ''
    soup = BeautifulSoup(text, 'html.parser')
    clean = soup.get_text(separator=' ', strip=True)
    clean = re.sub(r'\s+', ' ', clean)
    return clean.strip()