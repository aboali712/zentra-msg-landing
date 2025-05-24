import { useTranslation } from "react-i18next";

const useLangDirection = () => {
  const { i18n } = useTranslation();

  const isRTL = i18n.dir() === "rtl";
  const direction = isRTL ? "rtl" : "ltr";
  const align = isRTL ? "right" : "left";

  return {
    isRTL,
    direction,
    align,
    currentLang: i18n.language,
  };
};

export default useLangDirection;
