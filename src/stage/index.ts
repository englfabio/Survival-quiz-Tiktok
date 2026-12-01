import {beachStage} from './Beach';
import {canalStage} from './Canal';
import {stationDelayStage, stationFullStage, stationPlatformStage, stationStage} from './Station';
import {railwayStage, roadStage} from './Railway';
import {fieldStage, museumStage, streetHomeStage} from './Monstertruck';
import {fireDrillStage} from './FireDrill';
import {pigeonStreetStage, settlementStage, shedHallStage, trashStreetStage} from './Settlement';
import {bigLivingStage, legoLivingStage} from './TrashLiving';
import {atticStage} from './Attic';
import {aquariumHallStage, curvyRoadStage, parkingRingStage, parkingStage} from './Goldfish';
import {castleStage} from './Castle';
import {christmasRoomStage, hallStage, outsideStage, plainHallStage} from './Christmas';
import {bigKitchenStage, diningKitchenStage, kitchenStage, wgKitchenNightStage, wgKitchenStage} from './Kitchen';
import {outbackStage} from './Outback';
import {dentalStage} from './Dental';
import {bedroomMorningStage, bedroomNightStage, bedroomStage, elevatorStage, gamingRoomStage, trainStage} from './Bedroom';
import {officeStage} from './Office';
import {highwayStage, spaceStage} from './Highway';
import {drumHallStage, laundryRoomStage} from './Laundry';
import {openOfficeStage} from './OpenOffice';
import {clearingStage} from './Clearing';
import {forestStage} from './Forest';
import {autumnForestStage, streetStage} from './AutumnForest';
import {gardenStage, neighborLawnStage} from './Garden';
import {neighborGardenNightStage, neighborGardenStage} from './NeighborGarden';
import {parkStage} from './Park';
import {stairwellStage} from './Stairwell';
import {playgroundStage} from './Playground';
import {policeStationStage} from './PoliceStation';
import {graveyardStage} from './Graveyard';
import {lakeStage} from './Lake';
import {foyerStage} from './Foyer';
import {bathroomStage, cookieOfficeOutsideStage, cookieOfficeStage, homeOfficeStage, livingRoomStage, praxisStage, usbOfficeOutsideStage, usbOfficeStage} from './Rooms';
import type {StageDef} from './types';

/** Alle Bühnen. Neue Bühne = neue Datei + hier eintragen. */
export const STAGES: Record<string, StageDef> = {
  wald: forestStage,
  waldlichtung: clearingStage,
  seeufer: lakeStage,
  meeresstrand: beachStage,
  garten: gardenStage,
  burg: castleStage,
  friedhof: graveyardStage,
  badezimmer: bathroomStage,
  wohnzimmer: livingRoomStage,
  arztpraxis: praxisStage,
  weihnachtszimmer: christmasRoomStage,
  flur: hallStage,
  hauseingang: outsideStage,
  kueche: kitchenStage,
  'kueche-gross': bigKitchenStage,
  wohnkueche: diningKitchenStage,
  hausflur: plainHallStage,
  outback: outbackStage,
  zahnarztpraxis: dentalStage,
  schlafzimmer: bedroomStage,
  'schlafzimmer-morgen': bedroomMorningStage,
  'schlafzimmer-nacht': bedroomNightStage,
  gamingzimmer: gamingRoomStage,
  nachbarrasen: neighborLawnStage,
  buero: officeStage,
  bueroetage: openOfficeStage,
  aufzug: elevatorStage,
  bahn: trainStage,
  kanal: canalStage,
  bahnhof: stationStage,
  'bahnhof-voll': stationFullStage,
  bahnsteig: stationPlatformStage,
  waldherbst: autumnForestStage,
  waldstrasse: streetStage,
  park: parkStage,
  polizeiwache: policeStationStage,
  spielplatz: playgroundStage,
  nachbargarten: neighborGardenStage,
  'nachbargarten-nacht': neighborGardenNightStage,
  'wg-kueche': wgKitchenStage,
  'wg-kueche-nacht': wgKitchenNightStage,
  treppenhaus: stairwellStage,
  'bahnsteig-verspaetung': stationDelayStage,
  bahnstrecke: railwayStage,
  landstrasse: roadStage,
  'wohnzimmer-homeoffice': homeOfficeStage,
  'homeoffice-usb': usbOfficeStage,
  'homeoffice-usb-aussen': usbOfficeOutsideStage,
  'homeoffice-cookies': cookieOfficeStage,
  'homeoffice-cookies-aussen': cookieOfficeOutsideStage,
  eingangshalle: foyerStage,
  wohnstrasse: streetHomeStage,
  siedlung: settlementStage,
  taubenstrasse: pigeonStreetStage,
  muellstrasse: trashStreetStage,
  uebungsplatz: fireDrillStage,
  'wohnzimmer-gross': bigLivingStage,
  'wohnzimmer-lego': legoLivingStage,
  dachboden: atticStage,
  'gartenhaus-innen': shedHallStage,
  museum: museumStage,
  acker: fieldStage,
  autobahn: highwayStage,
  weltraum: spaceStage,
  waschkeller: laundryRoomStage,
  'trommel-innen': drumHallStage,
  parkplatz: parkingStage,
  'parkplatz-ring': parkingRingStage,
  kurvenstrasse: curvyRoadStage,
  'aquarium-innen': aquariumHallStage,
};
