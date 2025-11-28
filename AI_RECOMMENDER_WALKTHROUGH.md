# AI Course Recommender Upgrade

This document outlines the improvements made to the AI Course Recommender system to utilize real-time data from MongoDB.

## Overview

The AI Recommender has been upgraded from a generic recommender to a data-driven system that suggests courses specifically from the `programs` collection in MongoDB. This ensures that all recommendations are actionable and link to actual available programs.

## Changes Implemented

### 1. Backend Logic (`src/ai/flows/program-recommendation.ts`)

- **MongoDB Integration**: Imported `getProgramsCollection` to fetch available programs directly from the database.
- **Context-Aware Prompting**: Updated the Genkit prompt to include the list of available programs (`availablePrograms`) in the context.
- **Strict Recommendation Rules**: Instructed the AI to *only* recommend programs present in the provided list, preventing hallucinations.
- **Error Handling**: Added a check to handle cases where no programs are found in the database.

### 2. Frontend UI (`src/components/application/AIProgramRecommender.tsx`)

- **Empty State Handling**: Updated the UI to gracefully display a message if no specific programs are recommended (e.g., if the database is empty or no match is found).

## How It Works

1.  **User Input**: The user provides their background, interests, and statement of purpose via the UI.
2.  **Data Fetching**: The server action `recommendPrograms` fetches all active programs from the MongoDB `programs` collection.
3.  **AI Processing**: The list of programs, along with the user's profile, is sent to the Gemini AI model.
4.  **Recommendation**: The AI analyzes the user's profile against the course catalog and selects the best matches, providing reasoning for each.
5.  **Display**: The recommendations are displayed to the user.

## Prerequisites

- **MongoDB Connection**: Ensure `MONGODB_URI` is correctly set in `.env.local`.
- **Data**: The `programs` collection in your MongoDB database must be populated with course data (Title, Description, Category, AI Hint).

## Future Improvements

- **Vector Search**: For a large number of programs (e.g., >100), implement RAG (Retrieval-Augmented Generation) using vector embeddings to retrieve only the most relevant programs for the prompt context.
- **Filtering**: Add UI filters for category or duration to narrow down the search before sending to AI.
