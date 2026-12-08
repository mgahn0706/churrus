import { Box, Dialog, Tab, Tabs, Typography } from "@mui/material";
import Image from "next/image";
import { useState } from "react";
import TabPanel from "../Answer/TabPanel";
import { useMobileWidth } from "@/hooks/useMobileWIdth";

export default function MapModal({
  isOpen,
  scenarioId,
  places,
  onClose,
}: {
  isOpen: boolean;
  scenarioId: string;
  places: string[];
  onClose: () => void;
}) {
  const [selectedMap, setSelectedMap] = useState(places[0]);

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setSelectedMap(newValue);
  };

  const { isMobileWidth } = useMobileWidth();

  const hasPlaces = places.length > 0;

  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      sx={{
        p: 1,
        zIndex: 1000,
      }}
      maxWidth={isMobileWidth ? "xs" : "lg"}
    >
      {hasPlaces ? (
        <>
          <Tabs value={selectedMap} onChange={handleChange}>
            {places.map((place) => {
              return <Tab key={place} label={place} value={place} />;
            })}
          </Tabs>
          <TabPanel value={selectedMap} index={selectedMap}>
            <Image
              width={isMobileWidth ? 300 : 1080}
              height={isMobileWidth ? 160 : 600}
              priority
              alt="맵 이미지"
              src={`/image/scenario/${scenarioId}/map/${scenarioId}-${selectedMap}.webp`}
            />
          </TabPanel>
        </>
      ) : (
        <Box
          sx={{
            p: 4,
          }}
        >
          <Typography>지도 정보가 아직 준비되지 않았습니다.</Typography>
        </Box>
      )}
    </Dialog>
  );
}
