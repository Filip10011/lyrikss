import { HiOutlineHashtag, HiOutlineHome, HiOutlinePhotograph, HiOutlineUserGroup } from 'react-icons/hi';

export const genres = [
  { title: 'Pop', value: 'POP', deezerId: 132 },
  { title: 'Hip-Hop', value: 'HIP_HOP_RAP', deezerId: 116 },
  { title: 'Dance', value: 'DANCE', deezerId: 113 },
  { title: 'Electronic', value: 'ELECTRONIC', deezerId: 106 },
  { title: 'Soul', value: 'SOUL_RNB', deezerId: 165 },
  { title: 'Alternative', value: 'ALTERNATIVE', deezerId: 85 },
  { title: 'Rock', value: 'ROCK', deezerId: 152 },
  { title: 'Latin', value: 'LATIN', deezerId: 197 },
  { title: 'Film', value: 'FILM_TV', deezerId: 173 },
  { title: 'Country', value: 'COUNTRY', deezerId: 84 },
  { title: 'Worldwide', value: 'WORLDWIDE', deezerId: 0 },
  { title: 'Reggae', value: 'REGGAE_DANCE_HALL', deezerId: 144 },
  { title: 'Metal', value: 'METAL', deezerId: 464 },
  { title: 'Asian', value: 'ASIAN', deezerId: 16 },
];

export const links = [
  { name: 'Discover', to: '/', icon: HiOutlineHome },
  { name: 'Around You', to: '/around-you', icon: HiOutlinePhotograph },
  { name: 'Top Artists', to: '/top-artists', icon: HiOutlineUserGroup },
  { name: 'Top Charts', to: '/top-charts', icon: HiOutlineHashtag },
];
