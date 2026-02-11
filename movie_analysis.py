import pandas as pd
import numpy as np

# Read the CSV file
df = pd.read_csv('movies.csv')

# Basic analysis
print("\n=== Movie Dataset Analysis ===")
print(f"Total number of movies: {len(df)}")

# Get unique genres
genres = set()
for genre_list in df['genres'].str.split('|'):
    genres.update(genre_list)
print(f"\nUnique genres ({len(genres)}):")
for genre in sorted(genres):
    print(f"- {genre}")

# Movies per year
df['year'] = df['title'].str.extract(r'\((\d{4})\)')
print("\nNumber of movies by year:")
print(df['year'].value_counts().sort_index())

# Most common genre combinations
print("\nTop 5 most common genre combinations:")
genre_counts = df['genres'].value_counts().head()
for genres, count in genre_counts.items():
    print(f"- {genres}: {count} movies")

if __name__ == '__main__':
    pass