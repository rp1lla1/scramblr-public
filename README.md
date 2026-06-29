# Scramblr

### Scramblr is a music recommendation website that dynamically recommends new music and genre to the user as they listen on a free play page. 

---

## Features
- User Authentication
- Responsive Design
- Music Playback
- Listening History 
- Recommendation Algorithm

## Tech Stack
- Frontend: React, CSS
- Backend: Node.js
- Database: Google Firebase, QDrant Vector Database
- Other Tools: LAION - CLAP

## Setup
Read [SETUP.MD](./SETUP.MD) to set up the project locally

---

## Usage
When the website is running, you will be prompted to login. Enter a valid email to create an account. Afterwards you will be prompted to answer a survey, this survey will ask you for basic music taste options which include: Liked Songs, Liked Artists, Liked Genres, Disliked Genres. 

Once you fill out the survey, you will be brought to the playback page where the algorithm has generated a song list for you to listen to. While listening to the song you can interact via a like button, dislike button, or skip button. This will send information to the backend and change how it recommends you music dynamically.

---

## Project Structure
APIs are located in backend/src/apis  
Server is located in backend/src  
Client pages are located in frontend/src/pages  

---

## Project Difficulties/Challenges
As it turns out, it is difficult to determine a good recommendation algorithm that the user would both enjoy the music and experience something new. For the solution we ended up on, we decided to use LAION's Contrastive Language-Audio Pretraining A.I. to determine song similarity. The first iteration had trouble recommending something the user would see as "similar" in a human's eyes. To fine tune further, a larger database of music to train the A.I. would be needed.

---

## Main Contributers

- Jason Do: https://github.com/wavepin
- Bruce Do: https://github.com/Dos0n
- Theo Dor: https://github.com/TheoTheoTh
- Drew Marceau: https://github.com/drewcod
- Ceren Oguz: https://github.com/cerenoguz1
- Roshan Pillai: https://github.com/rp1lla1
- Noah Shayne: https://github.com/noahshayne

---

## Citations

Laion-CLAP 2023, Large-scale Contrastive Language Audio Pretraining with Feature FUsion and Keyword-to-Caption Augmentation by Wu, Yusong and Chen, Ke and Zhang, Tianyu and Hui, Yuchen and Berg-Kirkpatrick, Taylor and Dubnov, Shlomo. IEEE International Conference on Acoustics, Speech and SIgnal Processing, ICASSP 2023.

HTS-ATKE 2022, HTS-AT: A Hierarchical Token-Semantic Audio Transformer for Sound Classification and Detection by Ke Chen and Xingjian Du and Bilei Zhu and Zejun Ma and Taylor Berg-Kirkpatrick and Shlomo Dubno, IEEE International Conference on ACoustics, Speech and Signal Processing, ICASSP 2022.
