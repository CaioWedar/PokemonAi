import { Asset } from "expo-asset";
import { useEffect, useState } from "react";
import {
  loadTensorflowModel,
  type TensorflowModelDelegate,
  type TensorflowPlugin,
} from "react-native-fast-tflite";

// fast-tflite reads models with java.net.URL, which can't open the raw
// resource a release build resolves require() to, so copy it to a file first.
export function useBundledTfliteModel(
  moduleId: number,
  delegates: TensorflowModelDelegate[],
): TensorflowPlugin {
  const [plugin, setPlugin] = useState<TensorflowPlugin>({
    model: undefined,
    state: "loading",
  });

  useEffect(() => {
    let isActive = true;
    setPlugin({ model: undefined, state: "loading" });

    (async () => {
      try {
        const asset = await Asset.fromModule(moduleId).downloadAsync();
        const url = asset.localUri ?? asset.uri;
        const model = await loadTensorflowModel({ url }, delegates);
        if (isActive) setPlugin({ model, state: "loaded" });
      } catch (error) {
        if (isActive) {
          setPlugin({ model: undefined, state: "error", error: error as Error });
        }
      }
    })();

    return () => {
      isActive = false;
    };
  }, [moduleId, delegates]);

  return plugin;
}
