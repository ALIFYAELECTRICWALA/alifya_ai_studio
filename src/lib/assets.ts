import logo from '../assets/images/logo.png';
import cinemaCamera from '../assets/images/cinema_camera_studio.png';
import ugcSkincare from '../assets/images/service_ugc_skincare_1798103658316.jpg';
import aiEducation from '../assets/images/service_ai_education_1798103658842.jpg';
import appDevWorkspace from '../assets/images/app_dev_workspace.png';
import creativeRdStudio from '../assets/images/creative_rd_studio.png';
import youtubeStudio from '../assets/images/service_youtube_studio_1798103659123.jpg';

const uploadedPortrait = '/assets/aistudio/Elegant_Blue_Kurta_Portrait_1da57909.png';

export const studioAssets = {
  logo,
  heroPortrait: uploadedPortrait,
  aboutPortrait: uploadedPortrait,
  cinemaCamera,
  ugcSkincare,
  aiEducation,
  appDevWorkspace,
  creativeRdStudio,
  youtubeStudio,
} as const;
