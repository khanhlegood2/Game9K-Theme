import { useLanguage } from "@/components/i18n/LanguageProvider";
import { translateText } from "@/i18n/translate";
import { Plate } from "../../kit/react/draw";
import { StretchArt } from "./art";
import { readoutOf, PULLED } from "./rig";

export function TestRigFigure() {
  const { language } = useLanguage();
  const t = (text: string) => translateText(text, language);
  const pulled = readoutOf(PULLED).split("lean ")[1];

  return (
    <Plate
      fig={t("Hình 6")}
      title={t("Nhấn và kéo")}
      hint={t("Nhấn, sau đó kéo ← →")}
      readout={language === "vi" ? "120.0 × 32.0 · nghiêng 0.0 px" : "120.0 × 32.0 · lean 0.0 px"}
      keys={[
        { mark: "raised", label: t("Kính khi đang được giữ") },
        { mark: "dotted", label: t("Vị trí nghỉ") },
        { mark: "edge", label: t("Lực kéo từ điểm nhấn đến ngón tay") },
      ]}
      caption={t(`Một nút kính 120 × 32 trên giàn thử: xe trượt trên hai thanh dẫn được giữ bằng bốn lò xo, phía sau là đầu dò trên ray và một đồng hồ đo độ nghiêng. Khi kéo 80 px, kính nghiêng ${pulled}.`)}
    >
      <StretchArt />
    </Plate>
  );
}
