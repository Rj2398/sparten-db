import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getFaqData, getContactScreenData, aboutScreenData, resourceScreenData, homeScreenData } from "../redux/slices/homeSlice";
import { cmmcScreenData, industryScreenData, approachScreenData, complianceScreenData, globalFooter } from "../redux/slices/secondSlice";
import { getQueuedPosts, dequeuePost } from "../db.js";
import * as api from "../redux/api.js";
import { toast } from "react-toastify";

export function useOnlineSync() {
  const dispatch = useDispatch();

  useEffect(() => {
    const handleOnline = async () => {
      console.log("[Network Sync] Browser back online. Syncing database with latest API data...");
      
      // Dispatch requests to refresh and update database cache
      dispatch(homeScreenData());
      dispatch(getFaqData());
      dispatch(getContactScreenData());
      dispatch(aboutScreenData());
      dispatch(resourceScreenData());
      
      dispatch(cmmcScreenData());
      dispatch(industryScreenData());
      dispatch(approachScreenData());
      dispatch(complianceScreenData());
      dispatch(globalFooter());

      // Sync offline queued POST submissions
      try {
        const queuedPosts = await getQueuedPosts();
        if (queuedPosts.length > 0) {
          console.log(`[Network Sync] Found ${queuedPosts.length} queued POST requests. Syncing...`);
          for (const item of queuedPosts) {
            if (item.url === "/contact/submit") {
              await api.postContactScreenData(item.data);
              await dequeuePost(item.id);
              toast.success("Offline inquiry submitted successfully!");
            }
          }
        }
      } catch (postSyncError) {
        console.error("[Network Sync] Failed to sync offline POST requests:", postSyncError);
      }
    };

    window.addEventListener("online", handleOnline);
    return () => window.removeEventListener("online", handleOnline);
  }, [dispatch]);
}
