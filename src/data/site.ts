import profileData from './profile.json';
import settingsData from './site-settings.json';
import type { ProfileData, SiteSettings } from '../themes/types';

export const profile: ProfileData = profileData;
export const siteSettings = settingsData as SiteSettings;
