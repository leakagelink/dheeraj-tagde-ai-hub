import * as Linking from "expo-linking";
import * as WebBrowser from "expo-web-browser";

/** Opens a link; returns false when the phone has nothing that can open it. */
export async function openLink(url: string): Promise<boolean> {
  try {
    await Linking.openURL(url);
    return true;
  } catch {
    return false;
  }
}

/** Opens a web page inside the app. */
export async function openInApp(url: string): Promise<boolean> {
  try {
    await WebBrowser.openBrowserAsync(url);
    return true;
  } catch {
    return openLink(url);
  }
}
