import requests
import xml.etree.ElementTree as ET

def search_arxiv(query):

    url = f"http://export.arxiv.org/api/query?search_query=all:{query}&max_results=5"
    res = requests.get(url)

    root = ET.fromstring(res.text)

    papers = []

    for entry in root.findall("{http://www.w3.org/2005/Atom}entry"):
        title = entry.find("{http://www.w3.org/2005/Atom}title").text
        abstract = entry.find("{http://www.w3.org/2005/Atom}summary").text

        papers.append({
            "title": title,
            "abstract": abstract
        })

    return papers