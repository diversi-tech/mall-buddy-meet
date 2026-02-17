import { useState, useEffect, useCallback } from "react";
import { locationService } from "@/services";
import type { Mall } from "@/services";

interface GeolocationState {
  latitude: number | null;
  longitude: number | null;
  error: string | null;
  loading: boolean;
  permissionDenied: boolean;
}

export const useGeolocation = () => {
  const [state, setState] = useState<GeolocationState>({
    latitude: null,
    longitude: null,
    error: null,
    loading: true,
    permissionDenied: false,
  });

  const [detectedMall, setDetectedMall] = useState<Mall | null>(null);

  const requestLocation = useCallback(async () => {
    setState((prev) => ({ ...prev, loading: true, error: null }));

    try {
      const position = await locationService.getCurrentPosition();
      const { latitude, longitude } = position.coords;
      setState({ latitude, longitude, error: null, loading: false, permissionDenied: false });
      setDetectedMall(locationService.detectMall(latitude, longitude));
    } catch (err: any) {
      const permissionDenied = err?.code === 1; // PERMISSION_DENIED
      setState({
        latitude: null,
        longitude: null,
        error: err?.message ?? "Location error",
        loading: false,
        permissionDenied,
      });
      setDetectedMall(null);
    }
  }, []);

  useEffect(() => {
    requestLocation();
  }, [requestLocation]);

  const simulateMallEntry = useCallback((mallId?: string) => {
    const mall = mallId
      ? locationService.getMallById(mallId)
      : locationService.getMallById("azrieli-tlv");

    if (mall) {
      setState({
        latitude: mall.latitude,
        longitude: mall.longitude,
        error: null,
        loading: false,
        permissionDenied: false,
      });
      setDetectedMall(mall);
    }
  }, []);

  return {
    ...state,
    detectedMall,
    requestLocation,
    simulateMallEntry,
  };
};
