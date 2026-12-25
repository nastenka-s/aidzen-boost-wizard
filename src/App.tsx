import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Solar from "./pages/Solar";
import FormulaDushi from "./pages/FormulaDushi";
import Synastry from "./pages/Synastry";
import NatalChart from "./pages/NatalChart";
import NatalChartCalculator from "./pages/NatalChartCalculator";
import DataProcessingPolicy from "./pages/DataProcessingPolicy";
import PublicOffer from "./pages/PublicOffer";
import DataProcessing from "./pages/DataProcessing";
import Blog from "./pages/Blog";
import FormulaEvents from "./pages/FormulaEvents";
import ChisloSudby from "./pages/ChisloSudby";
import SovmestimostDolgih from "./pages/SovmestimostDolgih";
import PоказателиDeneg from "./pages/PоказателиDeneg";
import ChisloDoma from "./pages/ChisloDoma";
import Tranzity from "./pages/Tranzity";
import AstrologicalEvents2026 from "./pages/AstrologicalEvents2026";
import DivorceInAstrology from "./pages/DivorceInAstrology";
import TalentsInHoroscope from "./pages/TalentsInHoroscope";
import DecemberEvents2025 from "./pages/DecemberEvents2025";
import NovyjGod2026 from "./pages/NovyjGod2026";
import SeventhHouse from "./pages/SeventhHouse";
import MatrixSudby from "./pages/MatrixSudby";
import MatrixSudby22Arkana from "./pages/MatrixSudby22Arkana";
import DetiVNatalnoyKarte from "./pages/DetiVNatalnoyKarte";
import PervyiDomGoroskopa from "./pages/PervyiDomGoroskopa";
import VtoroyDomNatalnayKarta from "./pages/VtoroyDomNatalnayKarta";
import TretiDomGoroskopa from "./pages/TretiDomGoroskopa";
import ChetvertyiDomGoroskopa from "./pages/ChetvertyiDomGoroskopa";
import PyatyiDomGoroskopa from "./pages/PyatyiDomGoroskopa";
import ShestoyDomGoroskopa from "./pages/ShestoyDomGoroskopa";
import SedmoyDomGoroskopa from "./pages/SedmoyDomGoroskopa";
import VosmoyDomGoroskopa from "./pages/VosmoyDomGoroskopa";
import DevyatyiDomGoroskopa from "./pages/DevyatyiDomGoroskopa";
import DesyatyiDomGoroskopa from "./pages/DesyatyiDomGoroskopa";
import OdinnadcatyiDomGoroskopa from "./pages/OdinnadcatyiDomGoroskopa";
import DvenadtsatyiDomGoroskopa from "./pages/DvenadtsatyiDomGoroskopa";
import VeneraVDomahGoroskopa from "./pages/VeneraVDomahGoroskopa";
import MarsVDomahGoroskopa from "./pages/MarsVDomahGoroskopa";
import BogatstvoVNatalnoyKarte from "./pages/BogatstvoVNatalnoyKarte";
import MatricaSudbyDengiKarmaOtnosheniya from "./pages/MatricaSudbyDengiKarmaOtnosheniya";
import BrakiIRazvodyvNatalnoyKarte from "./pages/BrakiIRazvodyvNatalnoyKarte";
import KakVyitiIzMinusaVPlyus from "./pages/KakVyitiIzMinusaVPlyus";
import KakVychislitSvoy4Dom from "./pages/KakVychislitSvoy4Dom";
import Neurozen from "./pages/Neurozen";
import Skidki from "./pages/Skidki";
import SamorealizaciyaVNatalnoyKarteZhenshchiny from "./pages/SamorealizaciyaVNatalnoyKarteZhenshchiny";
import AstrologicheskayaSovmestimost from "./pages/AstrologicheskayaSovmestimost";
import LunnyjKalendarStrizhek2026 from "./pages/blog-auto/LunnyjKalendarStrizhek2026";
import LilitVNatalnojKarte from "./pages/blog-auto/LilitVNatalnojKarte";
import ChisloGoda2026Numerologiya from "./pages/blog-auto/ChisloGoda2026Numerologiya";
import SevernyjYuzhnyjUzlyNatalnayaKarta from "./pages/blog-auto/SevernyjYuzhnyjUzlyNatalnayaKarta";
import HironVNatalnojKarte from "./pages/blog-auto/HironVNatalnojKarte";
import ProgressiiVAstrologii from "./pages/blog-auto/ProgressiiVAstrologii";
import VozvrashchenieSaturna2930Let from "./pages/blog-auto/VozvrashchenieSaturna2930Let";
import ChisloDushiPoDateRozhdeniya from "./pages/blog-auto/ChisloDushiPoDateRozhdeniya";
import ChisloImeniNumerologiya from "./pages/blog-auto/ChisloImeniNumerologiya";
import KakChitatNatalnuyuKartu from "./pages/blog-auto/KakChitatNatalnuyuKartu";
import KakRasschitatMatricuSudby from "./pages/blog-auto/KakRasschitatMatricuSudby";
import Arkan1MagVMatriceSudby from "./pages/blog-auto/Arkan1MagVMatriceSudby";
import Arkan2ZhricaVMatriceSudby from "./pages/blog-auto/Arkan2ZhricaVMatriceSudby";
import Arkan3ImperatricaVMatriceSudby from "./pages/blog-auto/Arkan3ImperatricaVMatriceSudby";
import OdinakovyeCifryNaChasah from "./pages/blog-auto/OdinakovyeCifryNaChasah";
import KakRasschitatNatalnuyuKartu from "./pages/blog-auto/KakRasschitatNatalnuyuKartu";
import KakUznatChisloSudby from "./pages/blog-auto/KakUznatChisloSudby";
import AngelskayaNumerologiya from "./pages/blog-auto/AngelskayaNumerologiya";
import GoroskopNa2026God from "./pages/blog-auto/GoroskopNa2026God";
import LunnyjKalendarOgorodnika2026 from "./pages/blog-auto/LunnyjKalendarOgorodnika2026";
import SovmestimostPoDateRozhdeniya from "./pages/blog-auto/SovmestimostPoDateRozhdeniya";
import PrednaznachenieMatricaSudby from "./pages/blog-auto/PrednaznachenieMatricaSudby";
import ProfessiyaPoDateRozhdeniya from "./pages/blog-auto/ProfessiyaPoDateRozhdeniya";
import DomaGoroskopaZnachenie from "./pages/blog-auto/DomaGoroskopaZnachenie";
import AspektyPlanetVNatalnojKarte from "./pages/blog-auto/AspektyPlanetVNatalnojKarte";
import LunnyjKalendarPokupok2026 from "./pages/blog-auto/LunnyjKalendarPokupok2026";
import LunnyjKalendarZachatiya from "./pages/blog-auto/LunnyjKalendarZachatiya";
import LunnyjKalendarPohudeniya from "./pages/blog-auto/LunnyjKalendarPohudeniya";
import SovmestimostMatricaSudby from "./pages/blog-auto/SovmestimostMatricaSudby";
import SinastriyaNatalnyhKart from "./pages/blog-auto/SinastriyaNatalnyhKart";
import LiniyaLyubviMatricaSudby from "./pages/blog-auto/LiniyaLyubviMatricaSudby";
import ChisloDnyaRozhdeniya from "./pages/blog-auto/ChisloDnyaRozhdeniya";
import DenezhnyeArkanyMatrica from "./pages/blog-auto/DenezhnyeArkanyMatrica";
import PrizvaniePoNatalnojKarte from "./pages/blog-auto/PrizvaniePoNatalnojKarte";
import StihiiVNatalnojKarte from "./pages/blog-auto/StihiiVNatalnojKarte";
import RetrogradnayaVeneraVKarte from "./pages/blog-auto/RetrogradnayaVeneraVKarte";
import OvenVNatalnojKarte from "./pages/blog-auto/OvenVNatalnojKarte";
import TelecVNatalnojKarte from "./pages/blog-auto/TelecVNatalnojKarte";
import BliznecyVNatalnojKarte from "./pages/blog-auto/BliznecyVNatalnojKarte";
import RakVNatalnojKarte from "./pages/blog-auto/RakVNatalnojKarte";
import LevVNatalnojKarte from "./pages/blog-auto/LevVNatalnojKarte";
import DevaVNatalnojKarte from "./pages/blog-auto/DevaVNatalnojKarte";
import VesyVNatalnojKarte from "./pages/blog-auto/VesyVNatalnojKarte";
import SkorpionVNatalnojKarte from "./pages/blog-auto/SkorpionVNatalnojKarte";
import StrelecVNatalnojKarte from "./pages/blog-auto/StrelecVNatalnojKarte";
import RybyVNatalnojKarte from "./pages/blog-auto/RybyVNatalnojKarte";
import LunnyjKalendarSvadeb2026 from "./pages/blog-auto/LunnyjKalendarSvadeb2026";
import KarmicheskayaSovmestimost from "./pages/blog-auto/KarmicheskayaSovmestimost";
import MasterChislaNumerologiya from "./pages/blog-auto/MasterChislaNumerologiya";
import NumerologiyaNomeraTelefona from "./pages/blog-auto/NumerologiyaNomeraTelefona";
import FinansovyjPotokMatrica from "./pages/blog-auto/FinansovyjPotokMatrica";
import RetrogradnyjMerkurij2026 from "./pages/blog-auto/RetrogradnyjMerkurij2026";
import LunnyjKalendarManikyura2026 from "./pages/blog-auto/LunnyjKalendarManikyura2026";
import KakOpredelitAscendent from "./pages/blog-auto/KakOpredelitAscendent";
import UchebnikDoma from "./pages/blog-auto/UchebnikDoma";
import UchebnikMatricaSovmestimost from "./pages/blog-auto/UchebnikMatricaSovmestimost";
import GoroskopNa20261028 from "./pages/blog-auto/GoroskopNa20261028";
import Den11112026 from "./pages/blog-auto/Den11112026";
import GoroskopNaDekabr2026 from "./pages/blog-auto/GoroskopNaDekabr2026";
import GoroskopNaNedelyu2329Noyabrya2026 from "./pages/blog-auto/GoroskopNaNedelyu2329Noyabrya2026";
import NaryadNaNovyyGod2027 from "./pages/blog-auto/NaryadNaNovyyGod2027";
import KartaZhelaniy2027 from "./pages/blog-auto/KartaZhelaniy2027";
import GoroskopNaNedelyu9Noyabrya2026 from "./pages/blog-auto/GoroskopNaNedelyu9Noyabrya2026";
import GoroskopNaNoyabr2026 from "./pages/blog-auto/GoroskopNaNoyabr2026";
import GoroskopNa20261029 from "./pages/blog-auto/GoroskopNa20261029";
import UchebnikZnaki from "./pages/blog-auto/UchebnikZnaki";
import UchebnikMatricaMetody from "./pages/blog-auto/UchebnikMatricaMetody";
import GoroskopNa20261030 from "./pages/blog-auto/GoroskopNa20261030";
import UchebnikZapadnayaIVedicheskaya from "./pages/blog-auto/UchebnikZapadnayaIVedicheskaya";
import UchebnikArkan6 from "./pages/blog-auto/UchebnikArkan6";
import GoroskopNa20261031 from "./pages/blog-auto/GoroskopNa20261031";
import UchebnikPlanety from "./pages/blog-auto/UchebnikPlanety";
import UchebnikArkan9 from "./pages/blog-auto/UchebnikArkan9";
import GoroskopNa20261103 from "./pages/blog-auto/GoroskopNa20261103";
import UchebnikNatalnayaKarta from "./pages/blog-auto/UchebnikNatalnayaKarta";
import UchebnikArkan8 from "./pages/blog-auto/UchebnikArkan8";
import GoroskopNa20261104 from "./pages/blog-auto/GoroskopNa20261104";
import UchebnikPlaneta1 from "./pages/blog-auto/UchebnikPlaneta1";
import UchebnikArkan7 from "./pages/blog-auto/UchebnikArkan7";
import GoroskopNa20261105 from "./pages/blog-auto/GoroskopNa20261105";
import UchebnikPlaneta6 from "./pages/blog-auto/UchebnikPlaneta6";
import UchebnikArkan11 from "./pages/blog-auto/UchebnikArkan11";
import GoroskopNa20261106 from "./pages/blog-auto/GoroskopNa20261106";
import UchebnikPlaneta3 from "./pages/blog-auto/UchebnikPlaneta3";
import UchebnikArkan10 from "./pages/blog-auto/UchebnikArkan10";
import GoroskopNa20261107 from "./pages/blog-auto/GoroskopNa20261107";
import UchebnikAspekty from "./pages/blog-auto/UchebnikAspekty";
import UchebnikArkan15 from "./pages/blog-auto/UchebnikArkan15";
import GoroskopNa20261108 from "./pages/blog-auto/GoroskopNa20261108";
import UchebnikPlaneta0 from "./pages/blog-auto/UchebnikPlaneta0";
import GoroskopNa20261109 from "./pages/blog-auto/GoroskopNa20261109";
import UchebnikPlaneta4 from "./pages/blog-auto/UchebnikPlaneta4";
import UchebnikArkan19 from "./pages/blog-auto/UchebnikArkan19";
import GoroskopNa20261110 from "./pages/blog-auto/GoroskopNa20261110";
import UchebnikDom12 from "./pages/blog-auto/UchebnikDom12";
import UchebnikArkan3 from "./pages/blog-auto/UchebnikArkan3";
import GoroskopNa20261111 from "./pages/blog-auto/GoroskopNa20261111";
import UchebnikDom11 from "./pages/blog-auto/UchebnikDom11";
import UchebnikArkan18 from "./pages/blog-auto/UchebnikArkan18";
import GoroskopNa20261112 from "./pages/blog-auto/GoroskopNa20261112";
import UchebnikDom8 from "./pages/blog-auto/UchebnikDom8";
import GoroskopNa13Noyabrya2026 from "./pages/blog-auto/GoroskopNa13Noyabrya2026";
import Pyatnica13Noyabrya2026AstrologiyaNumerologiya from "./pages/blog-auto/Pyatnica13Noyabrya2026AstrologiyaNumerologiya";
import ZnakiZodiakaLyubovDoKoncaNoyabrya2026 from "./pages/blog-auto/ZnakiZodiakaLyubovDoKoncaNoyabrya2026";
import NatalnayaKartaBesplatnoKakRasschitat from "./pages/blog-auto/NatalnayaKartaBesplatnoKakRasschitat";
import GoroskopNaVyhodnye1415Noyabrya2026 from "./pages/blog-auto/GoroskopNaVyhodnye1415Noyabrya2026";
import LyubovnyyGoroskopNaVyhodnye1415Noyabrya2026 from "./pages/blog-auto/LyubovnyyGoroskopNaVyhodnye1415Noyabrya2026";
import VozvrashchatsyaKByvshemuHorarnayaAstrologiya from "./pages/blog-auto/VozvrashchatsyaKByvshemuHorarnayaAstrologiya";
import SovmestimostPoDatamRozhdeniyaBesplatno from "./pages/blog-auto/SovmestimostPoDatamRozhdeniyaBesplatno";
import GoroskopNaNedelyu1622Noyabrya2026 from "./pages/blog-auto/GoroskopNaNedelyu1622Noyabrya2026";
import FinansovyyGoroskopVtorayaPolovinaNoyabrya2026 from "./pages/blog-auto/FinansovyyGoroskopVtorayaPolovinaNoyabrya2026";
import ChisloSudbyPoDateRozhdeniyaRaschet from "./pages/blog-auto/ChisloSudbyPoDateRozhdeniyaRaschet";
import ZnakiZodiakaNeozhidannoePredlozhenieNoyabr2026 from "./pages/blog-auto/ZnakiZodiakaNeozhidannoePredlozhenieNoyabr2026";
import GoroskopNa16Noyabrya2026 from "./pages/blog-auto/GoroskopNa16Noyabrya2026";
import LyubovnyyGoroskop1622Noyabrya2026 from "./pages/blog-auto/LyubovnyyGoroskop1622Noyabrya2026";
import BlagopriyatnyeDniKonecNoyabrya2026 from "./pages/blog-auto/BlagopriyatnyeDniKonecNoyabrya2026";
import GoroskopNa17Noyabrya2026 from "./pages/blog-auto/GoroskopNa17Noyabrya2026";
import ZnakiZodiakaPeremenyVtorayaPolovinaNoyabrya2026 from "./pages/blog-auto/ZnakiZodiakaPeremenyVtorayaPolovinaNoyabrya2026";
import MenyatRabotuDoKonca2026UdachnyyPeriod from "./pages/blog-auto/MenyatRabotuDoKonca2026UdachnyyPeriod";
import Rodilis1101928ChislaNumerologiya from "./pages/blog-auto/Rodilis1101928ChislaNumerologiya";
import GoroskopNa18Noyabrya2026 from "./pages/blog-auto/GoroskopNa18Noyabrya2026";
import LyubovnyyGoroskopDekabr2026 from "./pages/blog-auto/LyubovnyyGoroskopDekabr2026";
import SovmestimostParZnakovZodiaka from "./pages/blog-auto/SovmestimostParZnakovZodiaka";
import BlagopriyatnyyPeriodDlyaPereezda from "./pages/blog-auto/BlagopriyatnyyPeriodDlyaPereezda";
import GoroskopNa19Noyabrya2026 from "./pages/blog-auto/GoroskopNa19Noyabrya2026";
import GoroskopNa20Noyabrya2026 from "./pages/blog-auto/GoroskopNa20Noyabrya2026";
import KogdaNachinatNovyeOtnosheniya2027 from "./pages/blog-auto/KogdaNachinatNovyeOtnosheniya2027";
import GoroskopNaVyhodnye2122Noyabrya2026 from "./pages/blog-auto/GoroskopNaVyhodnye2122Noyabrya2026";
import GoroskopNa21Noyabrya2026 from "./pages/blog-auto/GoroskopNa21Noyabrya2026";
import LyubovnyyGoroskop2122Noyabrya2026 from "./pages/blog-auto/LyubovnyyGoroskop2122Noyabrya2026";
import VeneraI7DomOdinTipLyudey from "./pages/blog-auto/VeneraI7DomOdinTipLyudey";
import KareraIDengiVNatalnoyKarte from "./pages/blog-auto/KareraIDengiVNatalnoyKarte";
import DenezhnyyGoroskop2329Noyabrya2026 from "./pages/blog-auto/DenezhnyyGoroskop2329Noyabrya2026";
import GoroskopNa22Noyabrya2026 from "./pages/blog-auto/GoroskopNa22Noyabrya2026";
import SovmestimostPoLune from "./pages/blog-auto/SovmestimostPoLune";
import SolnceLunaAscendent from "./pages/blog-auto/SolnceLunaAscendent";
import GoroskopNedelya2329NoyabryaRabotaDengiOtnosheniya from "./pages/blog-auto/GoroskopNedelya2329NoyabryaRabotaDengiOtnosheniya";
import GoroskopNa23Noyabrya2026 from "./pages/blog-auto/GoroskopNa23Noyabrya2026";
import LyubovnyyGoroskop2329Noyabrya2026 from "./pages/blog-auto/LyubovnyyGoroskop2329Noyabrya2026";
import VeneraVNatalnoyKarteSimpatiya from "./pages/blog-auto/VeneraVNatalnoyKarteSimpatiya";
import NatalnayaKartaBezVremeniRozhdeniya from "./pages/blog-auto/NatalnayaKartaBezVremeniRozhdeniya";
import GoroskopKarery2329Noyabrya2026 from "./pages/blog-auto/GoroskopKarery2329Noyabrya2026";
import GoroskopNa24Noyabrya2026 from "./pages/blog-auto/GoroskopNa24Noyabrya2026";
import LunaIMarsPosleSsory from "./pages/blog-auto/LunaIMarsPosleSsory";
import GoroskopNa25Noyabrya2026 from "./pages/blog-auto/GoroskopNa25Noyabrya2026";
import PartnerDlyaSeryeznyhOtnosheniy7Dom from "./pages/blog-auto/PartnerDlyaSeryeznyhOtnosheniy7Dom";
import KakChitatLunnyyKalendar from "./pages/blog-auto/KakChitatLunnyyKalendar";
import LyubovnyyGoroskopNaDekabr2026DlyaVsehZnakov from "./pages/blog-auto/LyubovnyyGoroskopNaDekabr2026DlyaVsehZnakov";
import GoroskopNa26Noyabrya2026 from "./pages/blog-auto/GoroskopNa26Noyabrya2026";
import OdinZnakRaznoePovedenieVOtnosheniyah from "./pages/blog-auto/OdinZnakRaznoePovedenieVOtnosheniyah";
import GoroskopNaVyhodnye2829Noyabrya2026 from "./pages/blog-auto/GoroskopNaVyhodnye2829Noyabrya2026";
import GoroskopNa27Noyabrya2026 from "./pages/blog-auto/GoroskopNa27Noyabrya2026";
import LyubovnyyGoroskop2829Noyabrya2026 from "./pages/blog-auto/LyubovnyyGoroskop2829Noyabrya2026";
import GoroskopKareryDekabr2026 from "./pages/blog-auto/GoroskopKareryDekabr2026";
import OdinTranzitRaznyeSfery from "./pages/blog-auto/OdinTranzitRaznyeSfery";
import GoroskopNa28Noyabrya2026 from "./pages/blog-auto/GoroskopNa28Noyabrya2026";
import DenezhnyyGoroskop30Noyabrya6Dekabrya2026 from "./pages/blog-auto/DenezhnyyGoroskop30Noyabrya6Dekabrya2026";
import LichnyyMesyacDekabrRaschet from "./pages/blog-auto/LichnyyMesyacDekabrRaschet";
import KarmicheskayaSovmestimostAspekty from "./pages/blog-auto/KarmicheskayaSovmestimostAspekty";
import DenezhnyyGoroskopDekabr2026 from "./pages/blog-auto/DenezhnyyGoroskopDekabr2026";
import DataZapuskaProektaElektivnayaAstrologiya from "./pages/blog-auto/DataZapuskaProektaElektivnayaAstrologiya";
import SolyarProstymiSlovami from "./pages/blog-auto/SolyarProstymiSlovami";
import LunnyyKalendar17Dekabrya2026 from "./pages/blog-auto/LunnyyKalendar17Dekabrya2026";
import LichnyyGod2027Raschet from "./pages/blog-auto/LichnyyGod2027Raschet";
import MarsVNatalnoyKarteKakVyDeystvuete from "./pages/blog-auto/MarsVNatalnoyKarteKakVyDeystvuete";
import Rodilis2112029ChislaNumerologiya from "./pages/blog-auto/Rodilis2112029ChislaNumerologiya";
import PustyeDomaVNatalnoyKarte from "./pages/blog-auto/PustyeDomaVNatalnoyKarte";
import ZnakiZodiakaPeremenyDekabr2026 from "./pages/blog-auto/ZnakiZodiakaPeremenyDekabr2026";
import GoroskopNa29Noyabrya2026 from "./pages/blog-auto/GoroskopNa29Noyabrya2026";
import MerkuriyVNatalnoyKarteKakVyDogovarivaetes from "./pages/blog-auto/MerkuriyVNatalnoyKarteKakVyDogovarivaetes";
import VeneraIMarsVSovmestimosti from "./pages/blog-auto/VeneraIMarsVSovmestimosti";
import KvadratPifagoraKakRasschitatPsihomatricu from "./pages/blog-auto/KvadratPifagoraKakRasschitatPsihomatricu";
import LyubovnyyGoroskop30Noyabrya6Dekabrya2026 from "./pages/blog-auto/LyubovnyyGoroskop30Noyabrya6Dekabrya2026";
import GoroskopNa30Noyabrya2026 from "./pages/blog-auto/GoroskopNa30Noyabrya2026";
import GoroskopKarery30Noyabrya6Dekabrya2026 from "./pages/blog-auto/GoroskopKarery30Noyabrya6Dekabrya2026";
import YupiterVNatalnoyKarteGdeLegcheRasti from "./pages/blog-auto/YupiterVNatalnoyKarteGdeLegcheRasti";
import Rodilis3122130ChislaNumerologiya from "./pages/blog-auto/Rodilis3122130ChislaNumerologiya";
import BlagopriyatnyeDniDekabr2026 from "./pages/blog-auto/BlagopriyatnyeDniDekabr2026";
import GoroskopNa1Dekabrya2026 from "./pages/blog-auto/GoroskopNa1Dekabrya2026";
import GoroskopNaNedelyu30Noyabrya6Dekabrya2026 from "./pages/blog-auto/GoroskopNaNedelyu30Noyabrya6Dekabrya2026";
import KardinalnyeFiksirovannyeMutabelnyeZnaki from "./pages/blog-auto/KardinalnyeFiksirovannyeMutabelnyeZnaki";
import PlanetaUpravitelZnakaZodiaka from "./pages/blog-auto/PlanetaUpravitelZnakaZodiaka";
import LichnyyDenVNumerologiiRaschet from "./pages/blog-auto/LichnyyDenVNumerologiiRaschet";
import ZnakiZodiakaLyubovDekabr2026 from "./pages/blog-auto/ZnakiZodiakaLyubovDekabr2026";
import GoroskopNa2Dekabrya2026 from "./pages/blog-auto/GoroskopNa2Dekabrya2026";
import StelliumVNatalnoyKarte from "./pages/blog-auto/StelliumVNatalnoyKarte";
import SeredinaNebaMcVNatalnoyKarte from "./pages/blog-auto/SeredinaNebaMcVNatalnoyKarte";
import KarmicheskieChisla13141619 from "./pages/blog-auto/KarmicheskieChisla13141619";
import LunnyyKalendar814Dekabrya2026 from "./pages/blog-auto/LunnyyKalendar814Dekabrya2026";
import GoroskopNa3Dekabrya2026 from "./pages/blog-auto/GoroskopNa3Dekabrya2026";
import Article5DomI7DomRomanIliSeryeznyeOtnosheniya from "./pages/blog-auto/5DomI7DomRomanIliSeryeznyeOtnosheniya";
import LunaVZnakahKakVyVosstanavlivaetes from "./pages/blog-auto/LunaVZnakahKakVyVosstanavlivaetes";
import SovmestimostPoChisluZhiznennogoPuti from "./pages/blog-auto/SovmestimostPoChisluZhiznennogoPuti";
import GoroskopNaVyhodnye56Dekabrya2026 from "./pages/blog-auto/GoroskopNaVyhodnye56Dekabrya2026";
import GoroskopNa4Dekabrya2026 from "./pages/blog-auto/GoroskopNa4Dekabrya2026";
import LyubovnyyGoroskop56Dekabrya2026 from "./pages/blog-auto/LyubovnyyGoroskop56Dekabrya2026";
import TochkaSchastyaKolesoFortunyRaschet from "./pages/blog-auto/TochkaSchastyaKolesoFortunyRaschet";
import Rodilis4132231ChislaNumerologiya from "./pages/blog-auto/Rodilis4132231ChislaNumerologiya";
import GoroskopNa7Dekabrya2026 from "./pages/blog-auto/GoroskopNa7Dekabrya2026";
import GoroskopNaNedelyu713Dekabrya2026 from "./pages/blog-auto/GoroskopNaNedelyu713Dekabrya2026";
import SaturnVNatalnoyKarteStrogostKSebe from "./pages/blog-auto/SaturnVNatalnoyKarteStrogostKSebe";
import LunaVeneraZabotaILyubov from "./pages/blog-auto/LunaVeneraZabotaILyubov";
import Rodilis51423ChislaNumerologiya from "./pages/blog-auto/Rodilis51423ChislaNumerologiya";
import DenezhnyyGoroskop713Dekabrya2026 from "./pages/blog-auto/DenezhnyyGoroskop713Dekabrya2026";
import GoroskopNa8Dekabrya2026 from "./pages/blog-auto/GoroskopNa8Dekabrya2026";
import ShodyashchiesyaRashodyashchiesyaAspekty from "./pages/blog-auto/ShodyashchiesyaRashodyashchiesyaAspekty";
import AscendentDescendentSohranitSebya from "./pages/blog-auto/AscendentDescendentSohranitSebya";
import Rodilis61524ChislaNumerologiya from "./pages/blog-auto/Rodilis61524ChislaNumerologiya";
import LyubovnyyGoroskop813Dekabrya2026 from "./pages/blog-auto/LyubovnyyGoroskop813Dekabrya2026";
import GoroskopNa9Dekabrya2026 from "./pages/blog-auto/GoroskopNa9Dekabrya2026";
import SolnceSaturnVNatalnoyKarteOshibki from "./pages/blog-auto/SolnceSaturnVNatalnoyKarteOshibki";
import SaturnVSinastriiNadezhnostIOcenka from "./pages/blog-auto/SaturnVSinastriiNadezhnostIOcenka";
import Rodilis71625ChislaNumerologiya from "./pages/blog-auto/Rodilis71625ChislaNumerologiya";
import GoroskopKarery913Dekabrya2026 from "./pages/blog-auto/GoroskopKarery913Dekabrya2026";
import GoroskopNa10Dekabrya2026 from "./pages/blog-auto/GoroskopNa10Dekabrya2026";
import OppoziciyaVNatalnoyKarteDvaZhelaniya from "./pages/blog-auto/OppoziciyaVNatalnoyKarteDvaZhelaniya";
import ObshchiyByudzhetPary2I8Doma from "./pages/blog-auto/ObshchiyByudzhetPary2I8Doma";
import Rodilis81726ChislaNumerologiya from "./pages/blog-auto/Rodilis81726ChislaNumerologiya";
import GoroskopNaVyhodnye1213Dekabrya2026 from "./pages/blog-auto/GoroskopNaVyhodnye1213Dekabrya2026";
import GoroskopNa11Dekabrya2026 from "./pages/blog-auto/GoroskopNa11Dekabrya2026";
import PodarokPoVenereVNatalnoyKarte from "./pages/blog-auto/PodarokPoVenereVNatalnoyKarte";
import LunaSaturnKakPrositPodderzhki from "./pages/blog-auto/LunaSaturnKakPrositPodderzhki";
import Rodilis91827ChislaNumerologiya from "./pages/blog-auto/Rodilis91827ChislaNumerologiya";
import LyubovnyyGoroskop1213Dekabrya2026 from "./pages/blog-auto/LyubovnyyGoroskop1213Dekabrya2026";
import GoroskopNa12Dekabrya2026 from "./pages/blog-auto/GoroskopNa12Dekabrya2026";
import PlanetaVRaznyhDomahPlacidusCelnoznakovaya from "./pages/blog-auto/PlanetaVRaznyhDomahPlacidusCelnoznakovaya";
import VeneraYupiterVSinastriiOzhidaniya from "./pages/blog-auto/VeneraYupiterVSinastriiOzhidaniya";
import Article2027God2Ili11Numerologiya from "./pages/blog-auto/Article2027God2Ili11Numerologiya";
import GoroskopNaNedelyu1420Dekabrya2026 from "./pages/blog-auto/GoroskopNaNedelyu1420Dekabrya2026";
import GoroskopNa13Dekabrya2026 from "./pages/blog-auto/GoroskopNa13Dekabrya2026";
import NedostayushchayaStihiyaVNatalnoyKarte from "./pages/blog-auto/NedostayushchayaStihiyaVNatalnoyKarte";
import MerkuriyLunaVSovmestimostiGovoritOChuvstvah from "./pages/blog-auto/MerkuriyLunaVSovmestimostiGovoritOChuvstvah";
import LichnyyGod9ZavershenieCikla from "./pages/blog-auto/LichnyyGod9ZavershenieCikla";
import DenezhnyyGoroskop1420Dekabrya2026 from "./pages/blog-auto/DenezhnyyGoroskop1420Dekabrya2026";
import GoroskopNa15Dekabrya2026 from "./pages/blog-auto/GoroskopNa15Dekabrya2026";
import TrinVNatalnoyKarteLegkiyAspekt from "./pages/blog-auto/TrinVNatalnoyKarteLegkiyAspekt";
import MarsVSinastriiSsoryVOtnosheniyah from "./pages/blog-auto/MarsVSinastriiSsoryVOtnosheniyah";
import LichnyyGod1NachaloCikla from "./pages/blog-auto/LichnyyGod1NachaloCikla";
import LyubovnyyGoroskop1520Dekabrya2026 from "./pages/blog-auto/LyubovnyyGoroskop1520Dekabrya2026";
import GoroskopNa16Dekabrya2026 from "./pages/blog-auto/GoroskopNa16Dekabrya2026";
import UglovyePosleduyushchiePadayushchieDoma from "./pages/blog-auto/UglovyePosleduyushchiePadayushchieDoma";
import SolnceILunaVSovmestimosti from "./pages/blog-auto/SolnceILunaVSovmestimosti";
import LichnyyGod2TerpenieISotrudnichestvo from "./pages/blog-auto/LichnyyGod2TerpenieISotrudnichestvo";
import GoroskopKarery1620Dekabrya2026 from "./pages/blog-auto/GoroskopKarery1620Dekabrya2026";
import GoroskopNa17Dekabrya2026 from "./pages/blog-auto/GoroskopNa17Dekabrya2026";
import LunnyeUzlyVNatalnoyKarte from "./pages/blog-auto/LunnyeUzlyVNatalnoyKarte";
import Article4DomVNatalnoyKarteDomIPartner from "./pages/blog-auto/Article4DomVNatalnoyKarteDomIPartner";
import LichnyyGod3ObshchenieITvorchestvo from "./pages/blog-auto/LichnyyGod3ObshchenieITvorchestvo";
import GoroskopNaVyhodnye1920Dekabrya2026 from "./pages/blog-auto/GoroskopNaVyhodnye1920Dekabrya2026";
import GoroskopNa18Dekabrya2026 from "./pages/blog-auto/GoroskopNa18Dekabrya2026";
import RetrogradnyePlanetyVNatalnoyKarte from "./pages/blog-auto/RetrogradnyePlanetyVNatalnoyKarte";
import KompozitnayaKartaISinastriyaRaznica from "./pages/blog-auto/KompozitnayaKartaISinastriyaRaznica";
import LyubovnyyGoroskop1920Dekabrya2026 from "./pages/blog-auto/LyubovnyyGoroskop1920Dekabrya2026";
import GoroskopNa19Dekabrya2026 from "./pages/blog-auto/GoroskopNa19Dekabrya2026";
import PlutonVSinastriiPrityazhenieIKontrol from "./pages/blog-auto/PlutonVSinastriiPrityazhenieIKontrol";
import LichnyyGod5Peremeny from "./pages/blog-auto/LichnyyGod5Peremeny";
import GoroskopNaNedelyu2127Dekabrya2026 from "./pages/blog-auto/GoroskopNaNedelyu2127Dekabrya2026";
import GoroskopNa20Dekabrya2026 from "./pages/blog-auto/GoroskopNa20Dekabrya2026";
import UranNeptunPlutonPlanetyPokoleniy from "./pages/blog-auto/UranNeptunPlutonPlanetyPokoleniy";
import NovyyGodSPartneromZnakiLuny from "./pages/blog-auto/NovyyGodSPartneromZnakiLuny";
import MasterChisla112233 from "./pages/blog-auto/MasterChisla112233";
import ZimneeSolncestoyanie21Dekabrya2026 from "./pages/blog-auto/ZimneeSolncestoyanie21Dekabrya2026";
import GoroskopNa21Dekabrya2026 from "./pages/blog-auto/GoroskopNa21Dekabrya2026";
import KvadratVNatalnoyKarteNapryazhenieIDeystvie from "./pages/blog-auto/KvadratVNatalnoyKarteNapryazhenieIDeystvie";
import Article11DomDruzhbaIOtnosheniya from "./pages/blog-auto/Article11DomDruzhbaIOtnosheniya";
import LichnyyMesyacYanvar2027 from "./pages/blog-auto/LichnyyMesyacYanvar2027";
import GoroskopOven2027 from "./pages/blog-auto/GoroskopOven2027";
import GoroskopOvenYanvar2027 from "./pages/blog-auto/GoroskopOvenYanvar2027";
import GoroskopTelec2027 from "./pages/blog-auto/GoroskopTelec2027";
import GoroskopTelecYanvar2027 from "./pages/blog-auto/GoroskopTelecYanvar2027";
import GoroskopBliznecy2027 from "./pages/blog-auto/GoroskopBliznecy2027";
import GoroskopBliznecyYanvar2027 from "./pages/blog-auto/GoroskopBliznecyYanvar2027";
import GoroskopRak2027 from "./pages/blog-auto/GoroskopRak2027";
import GoroskopRakYanvar2027 from "./pages/blog-auto/GoroskopRakYanvar2027";
import GoroskopLev2027 from "./pages/blog-auto/GoroskopLev2027";
import GoroskopLevYanvar2027 from "./pages/blog-auto/GoroskopLevYanvar2027";
import GoroskopDeva2027 from "./pages/blog-auto/GoroskopDeva2027";
import GoroskopDevaYanvar2027 from "./pages/blog-auto/GoroskopDevaYanvar2027";
import GoroskopVesy2027 from "./pages/blog-auto/GoroskopVesy2027";
import GoroskopVesyYanvar2027 from "./pages/blog-auto/GoroskopVesyYanvar2027";
import GoroskopSkorpion2027 from "./pages/blog-auto/GoroskopSkorpion2027";
import GoroskopSkorpionYanvar2027 from "./pages/blog-auto/GoroskopSkorpionYanvar2027";
import GoroskopStrelec2027 from "./pages/blog-auto/GoroskopStrelec2027";
import GoroskopStrelecYanvar2027 from "./pages/blog-auto/GoroskopStrelecYanvar2027";
import GoroskopKozerog2027 from "./pages/blog-auto/GoroskopKozerog2027";
import GoroskopKozerogYanvar2027 from "./pages/blog-auto/GoroskopKozerogYanvar2027";
import GoroskopVodoley2027 from "./pages/blog-auto/GoroskopVodoley2027";
import GoroskopVodoleyYanvar2027 from "./pages/blog-auto/GoroskopVodoleyYanvar2027";
import GoroskopRyby2027 from "./pages/blog-auto/GoroskopRyby2027";
import GoroskopRybyYanvar2027 from "./pages/blog-auto/GoroskopRybyYanvar2027";
import OnSnovaNapisalKakTy from "./pages/blog-auto/OnSnovaNapisalKakTy";
import S1YanvaryaNachnuNovuyuZhizn from "./pages/blog-auto/S1YanvaryaNachnuNovuyuZhizn";
import VsemPomogliIOstalisBezSil from "./pages/blog-auto/VsemPomogliIOstalisBezSil";
// __AUTOGEN_IMPORTS__ (do not remove — used by generate-blog-post edge function)
import CookieConsent from "./components/CookieConsent";
import LiveArticle from "./pages/LiveArticle";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <CookieConsent />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/goroskop-na-nedelyu-23-29-noyabrya-2026" element={<GoroskopNaNedelyu2329Noyabrya2026 />} />
          <Route path="/goroskop-na-nedelyu-30-noyabrya-6-dekabrya-2026" element={<GoroskopNaNedelyu30Noyabrya6Dekabrya2026 />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/den-11-11-2026-numerologiya" element={<Den11112026 />} />
          <Route path="/kak-vybrat-naryad-na-novyy-god-2027-po-astrologii" element={<NaryadNaNovyyGod2027 />} />
          <Route path="/karta-zhelaniy-na-2027-god" element={<KartaZhelaniy2027 />} />
          <Route path="/goroskop-na-dekabr-2026" element={<GoroskopNaDekabr2026 />} />
          <Route path="/goroskop-na-nedelyu-9-15-noyabrya-2026" element={<GoroskopNaNedelyu9Noyabrya2026 />} />
          <Route path="/goroskop-na-noyabr-2026" element={<GoroskopNaNoyabr2026 />} />
          {/* __AUTOGEN_ROUTES__ (do not remove — used by generate-blog-post edge function) */}
          <Route path="/on-snova-napisal-kak-ty" element={<OnSnovaNapisalKakTy />} />
          <Route path="/s-1-yanvarya-nachnu-novuyu-zhizn" element={<S1YanvaryaNachnuNovuyuZhizn />} />
          <Route path="/vsem-pomogli-i-ostalis-bez-sil" element={<VsemPomogliIOstalisBezSil />} />
          <Route path="/goroskop-ryby-yanvar-2027" element={<GoroskopRybyYanvar2027 />} />
          <Route path="/goroskop-ryby-2027" element={<GoroskopRyby2027 />} />
          <Route path="/goroskop-vodoley-yanvar-2027" element={<GoroskopVodoleyYanvar2027 />} />
          <Route path="/goroskop-vodoley-2027" element={<GoroskopVodoley2027 />} />
          <Route path="/goroskop-kozerog-yanvar-2027" element={<GoroskopKozerogYanvar2027 />} />
          <Route path="/goroskop-kozerog-2027" element={<GoroskopKozerog2027 />} />
          <Route path="/goroskop-strelec-yanvar-2027" element={<GoroskopStrelecYanvar2027 />} />
          <Route path="/goroskop-strelec-2027" element={<GoroskopStrelec2027 />} />
          <Route path="/goroskop-skorpion-yanvar-2027" element={<GoroskopSkorpionYanvar2027 />} />
          <Route path="/goroskop-skorpion-2027" element={<GoroskopSkorpion2027 />} />
          <Route path="/goroskop-vesy-yanvar-2027" element={<GoroskopVesyYanvar2027 />} />
          <Route path="/goroskop-vesy-2027" element={<GoroskopVesy2027 />} />
          <Route path="/goroskop-deva-yanvar-2027" element={<GoroskopDevaYanvar2027 />} />
          <Route path="/goroskop-deva-2027" element={<GoroskopDeva2027 />} />
          <Route path="/goroskop-lev-yanvar-2027" element={<GoroskopLevYanvar2027 />} />
          <Route path="/goroskop-lev-2027" element={<GoroskopLev2027 />} />
          <Route path="/goroskop-rak-yanvar-2027" element={<GoroskopRakYanvar2027 />} />
          <Route path="/goroskop-rak-2027" element={<GoroskopRak2027 />} />
          <Route path="/goroskop-bliznecy-yanvar-2027" element={<GoroskopBliznecyYanvar2027 />} />
          <Route path="/goroskop-bliznecy-2027" element={<GoroskopBliznecy2027 />} />
          <Route path="/goroskop-telec-yanvar-2027" element={<GoroskopTelecYanvar2027 />} />
          <Route path="/goroskop-telec-2027" element={<GoroskopTelec2027 />} />
          <Route path="/goroskop-oven-yanvar-2027" element={<GoroskopOvenYanvar2027 />} />
          <Route path="/goroskop-oven-2027" element={<GoroskopOven2027 />} />
          <Route path="/lichnyy-mesyac-yanvar-2027" element={<LichnyyMesyacYanvar2027 />} />
          <Route path="/11-dom-druzhba-i-otnosheniya" element={<Article11DomDruzhbaIOtnosheniya />} />
          <Route path="/kvadrat-v-natalnoy-karte-napryazhenie-i-deystvie" element={<KvadratVNatalnoyKarteNapryazhenieIDeystvie />} />
          <Route path="/goroskop-na-21-dekabrya-2026" element={<GoroskopNa21Dekabrya2026 />} />
          <Route path="/zimnee-solncestoyanie-21-dekabrya-2026" element={<ZimneeSolncestoyanie21Dekabrya2026 />} />
          <Route path="/master-chisla-11-22-33" element={<MasterChisla112233 />} />
          <Route path="/novyy-god-s-partnerom-znaki-luny" element={<NovyyGodSPartneromZnakiLuny />} />
          <Route path="/uran-neptun-pluton-planety-pokoleniy" element={<UranNeptunPlutonPlanetyPokoleniy />} />
          <Route path="/goroskop-na-20-dekabrya-2026" element={<GoroskopNa20Dekabrya2026 />} />
          <Route path="/goroskop-na-nedelyu-21-27-dekabrya-2026" element={<GoroskopNaNedelyu2127Dekabrya2026 />} />
          <Route path="/lichnyy-god-5-peremeny" element={<LichnyyGod5Peremeny />} />
          <Route path="/pluton-v-sinastrii-prityazhenie-i-kontrol" element={<PlutonVSinastriiPrityazhenieIKontrol />} />
          <Route path="/goroskop-na-19-dekabrya-2026" element={<GoroskopNa19Dekabrya2026 />} />
          <Route path="/lyubovnyy-goroskop-19-20-dekabrya-2026" element={<LyubovnyyGoroskop1920Dekabrya2026 />} />
          <Route path="/kompozitnaya-karta-i-sinastriya-raznica" element={<KompozitnayaKartaISinastriyaRaznica />} />
          <Route path="/retrogradnye-planety-v-natalnoy-karte" element={<RetrogradnyePlanetyVNatalnoyKarte />} />
          <Route path="/goroskop-na-18-dekabrya-2026" element={<GoroskopNa18Dekabrya2026 />} />
          <Route path="/goroskop-na-vyhodnye-19-20-dekabrya-2026" element={<GoroskopNaVyhodnye1920Dekabrya2026 />} />
          <Route path="/lichnyy-god-3-obshchenie-i-tvorchestvo" element={<LichnyyGod3ObshchenieITvorchestvo />} />
          <Route path="/4-dom-v-natalnoy-karte-dom-i-partner" element={<Article4DomVNatalnoyKarteDomIPartner />} />
          <Route path="/lunnye-uzly-v-natalnoy-karte" element={<LunnyeUzlyVNatalnoyKarte />} />
          <Route path="/goroskop-na-17-dekabrya-2026" element={<GoroskopNa17Dekabrya2026 />} />
          <Route path="/goroskop-karery-16-20-dekabrya-2026" element={<GoroskopKarery1620Dekabrya2026 />} />
          <Route path="/lichnyy-god-2-terpenie-i-sotrudnichestvo" element={<LichnyyGod2TerpenieISotrudnichestvo />} />
          <Route path="/solnce-i-luna-v-sovmestimosti" element={<SolnceILunaVSovmestimosti />} />
          <Route path="/uglovye-posleduyushchie-padayushchie-doma" element={<UglovyePosleduyushchiePadayushchieDoma />} />
          <Route path="/goroskop-na-16-dekabrya-2026" element={<GoroskopNa16Dekabrya2026 />} />
          <Route path="/lyubovnyy-goroskop-15-20-dekabrya-2026" element={<LyubovnyyGoroskop1520Dekabrya2026 />} />
          <Route path="/lichnyy-god-1-nachalo-cikla" element={<LichnyyGod1NachaloCikla />} />
          <Route path="/mars-v-sinastrii-ssory-v-otnosheniyah" element={<MarsVSinastriiSsoryVOtnosheniyah />} />
          <Route path="/trin-v-natalnoy-karte-legkiy-aspekt" element={<TrinVNatalnoyKarteLegkiyAspekt />} />
          <Route path="/goroskop-na-15-dekabrya-2026" element={<GoroskopNa15Dekabrya2026 />} />
          <Route path="/denezhnyy-goroskop-14-20-dekabrya-2026" element={<DenezhnyyGoroskop1420Dekabrya2026 />} />
          <Route path="/lichnyy-god-9-zavershenie-cikla" element={<LichnyyGod9ZavershenieCikla />} />
          <Route path="/merkuriy-luna-v-sovmestimosti-govorit-o-chuvstvah" element={<MerkuriyLunaVSovmestimostiGovoritOChuvstvah />} />
          <Route path="/nedostayushchaya-stihiya-v-natalnoy-karte" element={<NedostayushchayaStihiyaVNatalnoyKarte />} />
          <Route path="/goroskop-na-13-dekabrya-2026" element={<GoroskopNa13Dekabrya2026 />} />
          <Route path="/goroskop-na-nedelyu-14-20-dekabrya-2026" element={<GoroskopNaNedelyu1420Dekabrya2026 />} />
          <Route path="/2027-god-2-ili-11-numerologiya" element={<Article2027God2Ili11Numerologiya />} />
          <Route path="/venera-yupiter-v-sinastrii-ozhidaniya" element={<VeneraYupiterVSinastriiOzhidaniya />} />
          <Route path="/planeta-v-raznyh-domah-placidus-celnoznakovaya" element={<PlanetaVRaznyhDomahPlacidusCelnoznakovaya />} />
          <Route path="/goroskop-na-12-dekabrya-2026" element={<GoroskopNa12Dekabrya2026 />} />
          <Route path="/lyubovnyy-goroskop-12-13-dekabrya-2026" element={<LyubovnyyGoroskop1213Dekabrya2026 />} />
          <Route path="/rodilis-9-18-27-chisla-numerologiya" element={<Rodilis91827ChislaNumerologiya />} />
          <Route path="/luna-saturn-kak-prosit-podderzhki" element={<LunaSaturnKakPrositPodderzhki />} />
          <Route path="/podarok-po-venere-v-natalnoy-karte" element={<PodarokPoVenereVNatalnoyKarte />} />
          <Route path="/goroskop-na-11-dekabrya-2026" element={<GoroskopNa11Dekabrya2026 />} />
          <Route path="/goroskop-na-vyhodnye-12-13-dekabrya-2026" element={<GoroskopNaVyhodnye1213Dekabrya2026 />} />
          <Route path="/rodilis-8-17-26-chisla-numerologiya" element={<Rodilis81726ChislaNumerologiya />} />
          <Route path="/obshchiy-byudzhet-pary-2-i-8-doma" element={<ObshchiyByudzhetPary2I8Doma />} />
          <Route path="/oppoziciya-v-natalnoy-karte-dva-zhelaniya" element={<OppoziciyaVNatalnoyKarteDvaZhelaniya />} />
          <Route path="/goroskop-na-10-dekabrya-2026" element={<GoroskopNa10Dekabrya2026 />} />
          <Route path="/goroskop-karery-9-13-dekabrya-2026" element={<GoroskopKarery913Dekabrya2026 />} />
          <Route path="/rodilis-7-16-25-chisla-numerologiya" element={<Rodilis71625ChislaNumerologiya />} />
          <Route path="/saturn-v-sinastrii-nadezhnost-i-ocenka" element={<SaturnVSinastriiNadezhnostIOcenka />} />
          <Route path="/solnce-saturn-v-natalnoy-karte-oshibki" element={<SolnceSaturnVNatalnoyKarteOshibki />} />
          <Route path="/goroskop-na-9-dekabrya-2026" element={<GoroskopNa9Dekabrya2026 />} />
          <Route path="/lyubovnyy-goroskop-8-13-dekabrya-2026" element={<LyubovnyyGoroskop813Dekabrya2026 />} />
          <Route path="/rodilis-6-15-24-chisla-numerologiya" element={<Rodilis61524ChislaNumerologiya />} />
          <Route path="/ascendent-descendent-sohranit-sebya" element={<AscendentDescendentSohranitSebya />} />
          <Route path="/shodyashchiesya-rashodyashchiesya-aspekty" element={<ShodyashchiesyaRashodyashchiesyaAspekty />} />
          <Route path="/goroskop-na-8-dekabrya-2026" element={<GoroskopNa8Dekabrya2026 />} />
          <Route path="/denezhnyy-goroskop-7-13-dekabrya-2026" element={<DenezhnyyGoroskop713Dekabrya2026 />} />
          <Route path="/rodilis-5-14-23-chisla-numerologiya" element={<Rodilis51423ChislaNumerologiya />} />
          <Route path="/luna-venera-zabota-i-lyubov" element={<LunaVeneraZabotaILyubov />} />
          <Route path="/saturn-v-natalnoy-karte-strogost-k-sebe" element={<SaturnVNatalnoyKarteStrogostKSebe />} />
          <Route path="/goroskop-na-nedelyu-7-13-dekabrya-2026" element={<GoroskopNaNedelyu713Dekabrya2026 />} />
          <Route path="/goroskop-na-7-dekabrya-2026" element={<GoroskopNa7Dekabrya2026 />} />
          <Route path="/rodilis-4-13-22-31-chisla-numerologiya" element={<Rodilis4132231ChislaNumerologiya />} />
          <Route path="/tochka-schastya-koleso-fortuny-raschet" element={<TochkaSchastyaKolesoFortunyRaschet />} />
          <Route path="/lyubovnyy-goroskop-5-6-dekabrya-2026" element={<LyubovnyyGoroskop56Dekabrya2026 />} />
          <Route path="/goroskop-na-4-dekabrya-2026" element={<GoroskopNa4Dekabrya2026 />} />
          <Route path="/goroskop-na-vyhodnye-5-6-dekabrya-2026" element={<GoroskopNaVyhodnye56Dekabrya2026 />} />
          <Route path="/sovmestimost-po-chislu-zhiznennogo-puti" element={<SovmestimostPoChisluZhiznennogoPuti />} />
          <Route path="/luna-v-znakah-kak-vy-vosstanavlivaetes" element={<LunaVZnakahKakVyVosstanavlivaetes />} />
          <Route path="/5-dom-i-7-dom-roman-ili-seryeznye-otnosheniya" element={<Article5DomI7DomRomanIliSeryeznyeOtnosheniya />} />
          <Route path="/goroskop-na-3-dekabrya-2026" element={<GoroskopNa3Dekabrya2026 />} />
          <Route path="/lunnyy-kalendar-8-14-dekabrya-2026" element={<LunnyyKalendar814Dekabrya2026 />} />
          <Route path="/karmicheskie-chisla-13-14-16-19" element={<KarmicheskieChisla13141619 />} />
          <Route path="/seredina-neba-mc-v-natalnoy-karte" element={<SeredinaNebaMcVNatalnoyKarte />} />
          <Route path="/stellium-v-natalnoy-karte" element={<StelliumVNatalnoyKarte />} />
          <Route path="/goroskop-na-2-dekabrya-2026" element={<GoroskopNa2Dekabrya2026 />} />
          <Route path="/znaki-zodiaka-lyubov-dekabr-2026" element={<ZnakiZodiakaLyubovDekabr2026 />} />
          <Route path="/lichnyy-den-v-numerologii-raschet" element={<LichnyyDenVNumerologiiRaschet />} />
          <Route path="/planeta-upravitel-znaka-zodiaka" element={<PlanetaUpravitelZnakaZodiaka />} />
          <Route path="/kardinalnye-fiksirovannye-mutabelnye-znaki" element={<KardinalnyeFiksirovannyeMutabelnyeZnaki />} />
          <Route path="/goroskop-na-1-dekabrya-2026" element={<GoroskopNa1Dekabrya2026 />} />
          <Route path="/blagopriyatnye-dni-dekabr-2026" element={<BlagopriyatnyeDniDekabr2026 />} />
          <Route path="/rodilis-3-12-21-30-chisla-numerologiya" element={<Rodilis3122130ChislaNumerologiya />} />
          <Route path="/yupiter-v-natalnoy-karte-gde-legche-rasti" element={<YupiterVNatalnoyKarteGdeLegcheRasti />} />
          <Route path="/goroskop-karery-30-noyabrya-6-dekabrya-2026" element={<GoroskopKarery30Noyabrya6Dekabrya2026 />} />
          <Route path="/goroskop-na-30-noyabrya-2026" element={<GoroskopNa30Noyabrya2026 />} />
          <Route path="/lyubovnyy-goroskop-30-noyabrya-6-dekabrya-2026" element={<LyubovnyyGoroskop30Noyabrya6Dekabrya2026 />} />
          <Route path="/kvadrat-pifagora-kak-rasschitat-psihomatricu" element={<KvadratPifagoraKakRasschitatPsihomatricu />} />
          <Route path="/venera-i-mars-v-sovmestimosti" element={<VeneraIMarsVSovmestimosti />} />
          <Route path="/merkuriy-v-natalnoy-karte-kak-vy-dogovarivaetes" element={<MerkuriyVNatalnoyKarteKakVyDogovarivaetes />} />
          <Route path="/goroskop-na-29-noyabrya-2026" element={<GoroskopNa29Noyabrya2026 />} />
          <Route path="/znaki-zodiaka-peremeny-dekabr-2026" element={<ZnakiZodiakaPeremenyDekabr2026 />} />
          <Route path="/pustye-doma-v-natalnoy-karte" element={<PustyeDomaVNatalnoyKarte />} />
          <Route path="/rodilis-2-11-20-29-chisla-numerologiya" element={<Rodilis2112029ChislaNumerologiya />} />
          <Route path="/mars-v-natalnoy-karte-kak-vy-deystvuete" element={<MarsVNatalnoyKarteKakVyDeystvuete />} />
          <Route path="/lichnyy-god-2027-raschet" element={<LichnyyGod2027Raschet />} />
          <Route path="/lunnyy-kalendar-1-7-dekabrya-2026" element={<LunnyyKalendar17Dekabrya2026 />} />
          <Route path="/solyar-prostymi-slovami" element={<SolyarProstymiSlovami />} />
          <Route path="/data-zapuska-proekta-elektivnaya-astrologiya" element={<DataZapuskaProektaElektivnayaAstrologiya />} />
          <Route path="/denezhnyy-goroskop-dekabr-2026" element={<DenezhnyyGoroskopDekabr2026 />} />
          <Route path="/karmicheskaya-sovmestimost-aspekty" element={<KarmicheskayaSovmestimostAspekty />} />
          <Route path="/lichnyy-mesyac-dekabr-raschet" element={<LichnyyMesyacDekabrRaschet />} />
          <Route path="/denezhnyy-goroskop-30-noyabrya-6-dekabrya-2026" element={<DenezhnyyGoroskop30Noyabrya6Dekabrya2026 />} />
          <Route path="/goroskop-na-28-noyabrya-2026" element={<GoroskopNa28Noyabrya2026 />} />
          <Route path="/odin-tranzit-raznye-sfery" element={<OdinTranzitRaznyeSfery />} />
          <Route path="/goroskop-karery-dekabr-2026" element={<GoroskopKareryDekabr2026 />} />
          <Route path="/lyubovnyy-goroskop-28-29-noyabrya-2026" element={<LyubovnyyGoroskop2829Noyabrya2026 />} />
          <Route path="/goroskop-na-27-noyabrya-2026" element={<GoroskopNa27Noyabrya2026 />} />
          <Route path="/goroskop-na-vyhodnye-28-29-noyabrya-2026" element={<GoroskopNaVyhodnye2829Noyabrya2026 />} />
          <Route path="/odin-znak-raznoe-povedenie-v-otnosheniyah" element={<OdinZnakRaznoePovedenieVOtnosheniyah />} />
          <Route path="/goroskop-na-26-noyabrya-2026" element={<GoroskopNa26Noyabrya2026 />} />
          <Route path="/lyubovnyy-goroskop-na-dekabr-2026-dlya-vseh-znakov" element={<LyubovnyyGoroskopNaDekabr2026DlyaVsehZnakov />} />
          <Route path="/kak-chitat-lunnyy-kalendar" element={<KakChitatLunnyyKalendar />} />
          <Route path="/partner-dlya-seryeznyh-otnosheniy-7-dom" element={<PartnerDlyaSeryeznyhOtnosheniy7Dom />} />
          <Route path="/goroskop-na-25-noyabrya-2026" element={<GoroskopNa25Noyabrya2026 />} />
          <Route path="/luna-i-mars-posle-ssory" element={<LunaIMarsPosleSsory />} />
          <Route path="/goroskop-na-24-noyabrya-2026" element={<GoroskopNa24Noyabrya2026 />} />
          <Route path="/goroskop-karery-23-29-noyabrya-2026" element={<GoroskopKarery2329Noyabrya2026 />} />
          <Route path="/natalnaya-karta-bez-vremeni-rozhdeniya" element={<NatalnayaKartaBezVremeniRozhdeniya />} />
          <Route path="/venera-v-natalnoy-karte-simpatiya" element={<VeneraVNatalnoyKarteSimpatiya />} />
          <Route path="/lyubovnyy-goroskop-23-29-noyabrya-2026" element={<LyubovnyyGoroskop2329Noyabrya2026 />} />
          <Route path="/goroskop-na-23-noyabrya-2026" element={<GoroskopNa23Noyabrya2026 />} />
          <Route path="/goroskop-nedelya-23-29-noyabrya-rabota-dengi-otnosheniya" element={<GoroskopNedelya2329NoyabryaRabotaDengiOtnosheniya />} />
          <Route path="/solnce-luna-ascendent" element={<SolnceLunaAscendent />} />
          <Route path="/sovmestimost-po-lune" element={<SovmestimostPoLune />} />
          <Route path="/goroskop-na-22-noyabrya-2026" element={<GoroskopNa22Noyabrya2026 />} />
          <Route path="/denezhnyy-goroskop-23-29-noyabrya-2026" element={<DenezhnyyGoroskop2329Noyabrya2026 />} />
          <Route path="/karera-i-dengi-v-natalnoy-karte" element={<KareraIDengiVNatalnoyKarte />} />
          <Route path="/venera-i-7-dom-odin-tip-lyudey" element={<VeneraI7DomOdinTipLyudey />} />
          <Route path="/lyubovnyy-goroskop-21-22-noyabrya-2026" element={<LyubovnyyGoroskop2122Noyabrya2026 />} />
          <Route path="/goroskop-na-21-noyabrya-2026" element={<GoroskopNa21Noyabrya2026 />} />
          <Route path="/goroskop-na-vyhodnye-21-22-noyabrya-2026" element={<GoroskopNaVyhodnye2122Noyabrya2026 />} />
          <Route path="/kogda-nachinat-novye-otnosheniya-2027" element={<KogdaNachinatNovyeOtnosheniya2027 />} />
          <Route path="/goroskop-na-20-noyabrya-2026" element={<GoroskopNa20Noyabrya2026 />} />
          <Route path="/goroskop-na-19-noyabrya-2026" element={<GoroskopNa19Noyabrya2026 />} />
          <Route path="/blagopriyatnyy-period-dlya-pereezda" element={<BlagopriyatnyyPeriodDlyaPereezda />} />
          <Route path="/sovmestimost-par-znakov-zodiaka" element={<SovmestimostParZnakovZodiaka />} />
          <Route path="/lyubovnyy-goroskop-dekabr-2026" element={<LyubovnyyGoroskopDekabr2026 />} />
          <Route path="/goroskop-na-18-noyabrya-2026" element={<GoroskopNa18Noyabrya2026 />} />
          <Route path="/rodilis-1-10-19-28-chisla-numerologiya" element={<Rodilis1101928ChislaNumerologiya />} />
          <Route path="/menyat-rabotu-do-konca-2026-udachnyy-period" element={<MenyatRabotuDoKonca2026UdachnyyPeriod />} />
          <Route path="/znaki-zodiaka-peremeny-vtoraya-polovina-noyabrya-2026" element={<ZnakiZodiakaPeremenyVtorayaPolovinaNoyabrya2026 />} />
          <Route path="/goroskop-na-17-noyabrya-2026" element={<GoroskopNa17Noyabrya2026 />} />
          <Route path="/blagopriyatnye-dni-konec-noyabrya-2026" element={<BlagopriyatnyeDniKonecNoyabrya2026 />} />
          <Route path="/lyubovnyy-goroskop-16-22-noyabrya-2026" element={<LyubovnyyGoroskop1622Noyabrya2026 />} />
          <Route path="/goroskop-na-16-noyabrya-2026" element={<GoroskopNa16Noyabrya2026 />} />
          <Route path="/znaki-zodiaka-neozhidannoe-predlozhenie-noyabr-2026" element={<ZnakiZodiakaNeozhidannoePredlozhenieNoyabr2026 />} />
          <Route path="/chislo-sudby-po-date-rozhdeniya-raschet" element={<ChisloSudbyPoDateRozhdeniyaRaschet />} />
          <Route path="/finansovyy-goroskop-vtoraya-polovina-noyabrya-2026" element={<FinansovyyGoroskopVtorayaPolovinaNoyabrya2026 />} />
          <Route path="/goroskop-na-nedelyu-16-22-noyabrya-2026" element={<GoroskopNaNedelyu1622Noyabrya2026 />} />
          <Route path="/sovmestimost-po-datam-rozhdeniya-besplatno" element={<SovmestimostPoDatamRozhdeniyaBesplatno />} />
          <Route path="/vozvrashchatsya-k-byvshemu-horarnaya-astrologiya" element={<VozvrashchatsyaKByvshemuHorarnayaAstrologiya />} />
          <Route path="/lyubovnyy-goroskop-na-vyhodnye-14-15-noyabrya-2026" element={<LyubovnyyGoroskopNaVyhodnye1415Noyabrya2026 />} />
          <Route path="/goroskop-na-vyhodnye-14-15-noyabrya-2026" element={<GoroskopNaVyhodnye1415Noyabrya2026 />} />
          <Route path="/natalnaya-karta-besplatno-kak-rasschitat" element={<NatalnayaKartaBesplatnoKakRasschitat />} />
          <Route path="/znaki-zodiaka-lyubov-do-konca-noyabrya-2026" element={<ZnakiZodiakaLyubovDoKoncaNoyabrya2026 />} />
          <Route path="/pyatnica-13-noyabrya-2026-astrologiya-numerologiya" element={<Pyatnica13Noyabrya2026AstrologiyaNumerologiya />} />
          <Route path="/goroskop-na-13-noyabrya-2026" element={<GoroskopNa13Noyabrya2026 />} />
          <Route path="/uchebnik-dom-8" element={<UchebnikDom8 />} />
          <Route path="/goroskop-na-2026-11-12" element={<GoroskopNa20261112 />} />
          <Route path="/uchebnik-arkan-18" element={<UchebnikArkan18 />} />
          <Route path="/uchebnik-dom-11" element={<UchebnikDom11 />} />
          <Route path="/goroskop-na-2026-11-11" element={<GoroskopNa20261111 />} />
          <Route path="/uchebnik-arkan-3" element={<UchebnikArkan3 />} />
          <Route path="/uchebnik-dom-12" element={<UchebnikDom12 />} />
          <Route path="/goroskop-na-2026-11-10" element={<GoroskopNa20261110 />} />
          <Route path="/uchebnik-arkan-19" element={<UchebnikArkan19 />} />
          <Route path="/uchebnik-planeta-4" element={<UchebnikPlaneta4 />} />
          <Route path="/goroskop-na-2026-11-09" element={<GoroskopNa20261109 />} />
          <Route path="/uchebnik-planeta-0" element={<UchebnikPlaneta0 />} />
          <Route path="/goroskop-na-2026-11-08" element={<GoroskopNa20261108 />} />
          <Route path="/uchebnik-arkan-15" element={<UchebnikArkan15 />} />
          <Route path="/uchebnik-aspekty" element={<UchebnikAspekty />} />
          <Route path="/goroskop-na-2026-11-07" element={<GoroskopNa20261107 />} />
          <Route path="/uchebnik-arkan-10" element={<UchebnikArkan10 />} />
          <Route path="/uchebnik-planeta-3" element={<UchebnikPlaneta3 />} />
          <Route path="/goroskop-na-2026-11-06" element={<GoroskopNa20261106 />} />
          <Route path="/uchebnik-arkan-11" element={<UchebnikArkan11 />} />
          <Route path="/uchebnik-planeta-6" element={<UchebnikPlaneta6 />} />
          <Route path="/goroskop-na-2026-11-05" element={<GoroskopNa20261105 />} />
          <Route path="/uchebnik-arkan-7" element={<UchebnikArkan7 />} />
          <Route path="/uchebnik-planeta-1" element={<UchebnikPlaneta1 />} />
          <Route path="/goroskop-na-2026-11-04" element={<GoroskopNa20261104 />} />
          <Route path="/uchebnik-arkan-8" element={<UchebnikArkan8 />} />
          <Route path="/uchebnik-natalnaya-karta" element={<UchebnikNatalnayaKarta />} />
          <Route path="/goroskop-na-2026-11-03" element={<GoroskopNa20261103 />} />
          <Route path="/uchebnik-arkan-9" element={<UchebnikArkan9 />} />
          <Route path="/uchebnik-planety" element={<UchebnikPlanety />} />
          <Route path="/goroskop-na-2026-10-31" element={<GoroskopNa20261031 />} />
          <Route path="/uchebnik-arkan-6" element={<UchebnikArkan6 />} />
          <Route path="/uchebnik-zapadnaya-i-vedicheskaya" element={<UchebnikZapadnayaIVedicheskaya />} />
          <Route path="/goroskop-na-2026-10-30" element={<GoroskopNa20261030 />} />
          <Route path="/uchebnik-matrica-metody" element={<UchebnikMatricaMetody />} />
          <Route path="/uchebnik-znaki" element={<UchebnikZnaki />} />
          <Route path="/goroskop-na-2026-10-29" element={<GoroskopNa20261029 />} />
          <Route path="/goroskop-na-2026-10-28" element={<GoroskopNa20261028 />} />
          <Route path="/uchebnik-matrica-sovmestimost" element={<UchebnikMatricaSovmestimost />} />
          <Route path="/uchebnik-doma" element={<UchebnikDoma />} />
          <Route path="/kak-opredelit-ascendent" element={<KakOpredelitAscendent />} />
          <Route path="/lunnyj-kalendar-manikyura-2026" element={<LunnyjKalendarManikyura2026 />} />
          <Route path="/retrogradnyj-merkurij-2026" element={<RetrogradnyjMerkurij2026 />} />
          <Route path="/finansovyj-potok-matrica" element={<FinansovyjPotokMatrica />} />
          <Route path="/numerologiya-nomera-telefona" element={<NumerologiyaNomeraTelefona />} />
          <Route path="/master-chisla-numerologiya" element={<MasterChislaNumerologiya />} />
          <Route path="/karmicheskaya-sovmestimost" element={<KarmicheskayaSovmestimost />} />
          <Route path="/lunnyj-kalendar-svadeb-2026" element={<LunnyjKalendarSvadeb2026 />} />
          <Route path="/ryby-v-natalnoj-karte" element={<RybyVNatalnojKarte />} />
          <Route path="/strelec-v-natalnoj-karte" element={<StrelecVNatalnojKarte />} />
          <Route path="/skorpion-v-natalnoj-karte" element={<SkorpionVNatalnojKarte />} />
          <Route path="/vesy-v-natalnoj-karte" element={<VesyVNatalnojKarte />} />
          <Route path="/deva-v-natalnoj-karte" element={<DevaVNatalnojKarte />} />
          <Route path="/lev-v-natalnoj-karte" element={<LevVNatalnojKarte />} />
          <Route path="/rak-v-natalnoj-karte" element={<RakVNatalnojKarte />} />
          <Route path="/bliznecy-v-natalnoj-karte" element={<BliznecyVNatalnojKarte />} />
          <Route path="/telec-v-natalnoj-karte" element={<TelecVNatalnojKarte />} />
          <Route path="/oven-v-natalnoj-karte" element={<OvenVNatalnojKarte />} />
          <Route path="/retrogradnaya-venera-v-karte" element={<RetrogradnayaVeneraVKarte />} />
          <Route path="/stihii-v-natalnoj-karte" element={<StihiiVNatalnojKarte />} />
          <Route path="/prizvanie-po-natalnoj-karte" element={<PrizvaniePoNatalnojKarte />} />
          <Route path="/denezhnye-arkany-matrica" element={<DenezhnyeArkanyMatrica />} />
          <Route path="/chislo-dnya-rozhdeniya" element={<ChisloDnyaRozhdeniya />} />
          <Route path="/liniya-lyubvi-matrica-sudby" element={<LiniyaLyubviMatricaSudby />} />
          <Route path="/sinastriya-natalnyh-kart" element={<SinastriyaNatalnyhKart />} />
          <Route path="/sovmestimost-matrica-sudby" element={<SovmestimostMatricaSudby />} />
          <Route path="/lunnyj-kalendar-pohudeniya" element={<LunnyjKalendarPohudeniya />} />
          <Route path="/lunnyj-kalendar-zachatiya" element={<LunnyjKalendarZachatiya />} />
          <Route path="/lunnyj-kalendar-pokupok-2026" element={<LunnyjKalendarPokupok2026 />} />
          <Route path="/aspekty-planet-v-natalnoj-karte" element={<AspektyPlanetVNatalnojKarte />} />
          <Route path="/doma-goroskopa-znachenie" element={<DomaGoroskopaZnachenie />} />
          <Route path="/professiya-po-date-rozhdeniya" element={<ProfessiyaPoDateRozhdeniya />} />
          <Route path="/prednaznachenie-matrica-sudby" element={<PrednaznachenieMatricaSudby />} />
          <Route path="/sovmestimost-po-date-rozhdeniya" element={<SovmestimostPoDateRozhdeniya />} />
          <Route path="/lunnyj-kalendar-ogorodnika-2026" element={<LunnyjKalendarOgorodnika2026 />} />
          <Route path="/goroskop-na-2026-god" element={<GoroskopNa2026God />} />
          <Route path="/angelskaya-numerologiya" element={<AngelskayaNumerologiya />} />
          <Route path="/kak-uznat-chislo-sudby" element={<KakUznatChisloSudby />} />
          <Route path="/kak-rasschitat-natalnuyu-kartu" element={<KakRasschitatNatalnuyuKartu />} />
          <Route path="/odinakovye-cifry-na-chasah" element={<OdinakovyeCifryNaChasah />} />
          <Route path="/arkan-3-imperatrica-v-matrice-sudby" element={<Arkan3ImperatricaVMatriceSudby />} />
          <Route path="/arkan-2-zhrica-v-matrice-sudby" element={<Arkan2ZhricaVMatriceSudby />} />
          <Route path="/arkan-1-mag-v-matrice-sudby" element={<Arkan1MagVMatriceSudby />} />
          <Route path="/kak-rasschitat-matricu-sudby" element={<KakRasschitatMatricuSudby />} />
          <Route path="/kak-chitat-natalnuyu-kartu" element={<KakChitatNatalnuyuKartu />} />
          <Route path="/chislo-imeni-numerologiya" element={<ChisloImeniNumerologiya />} />
          <Route path="/chislo-dushi-po-date-rozhdeniya" element={<ChisloDushiPoDateRozhdeniya />} />
          <Route path="/vozvrashchenie-saturna-29-30-let" element={<VozvrashchenieSaturna2930Let />} />
          <Route path="/progressii-v-astrologii" element={<ProgressiiVAstrologii />} />
          <Route path="/hiron-v-natalnoj-karte" element={<HironVNatalnojKarte />} />
          <Route path="/severnyj-yuzhnyj-uzly-natalnaya-karta" element={<SevernyjYuzhnyjUzlyNatalnayaKarta />} />
          <Route path="/chislo-goda-2026-numerologiya" element={<ChisloGoda2026Numerologiya />} />
          <Route path="/lilit-v-natalnoj-karte" element={<LilitVNatalnojKarte />} />
          <Route path="/lunnyj-kalendar-strizhek-2026" element={<LunnyjKalendarStrizhek2026 />} />
          <Route path="/venera-v-domah-goroskopa" element={<VeneraVDomahGoroskopa />} />
          <Route path="/mars-v-domah-goroskopa" element={<MarsVDomahGoroskopa />} />
          <Route path="/bogatstvo-v-natalnoy-karte" element={<BogatstvoVNatalnoyKarte />} />
          <Route path="/matrica-sudby-dengi-karma-otnosheniya" element={<MatricaSudbyDengiKarmaOtnosheniya />} />
          <Route path="/braki-i-razvody-v-natalnoy-karte" element={<BrakiIRazvodyvNatalnoyKarte />} />
          <Route path="/kak-vyiti-iz-minusa-v-plyus-po-arkanu" element={<KakVyitiIzMinusaVPlyus />} />
          <Route path="/kak-vychislit-svoy-4-dom" element={<KakVychislitSvoy4Dom />} />
          <Route path="/samorealizaciya-v-natalnoy-karte-zhenshchiny" element={<SamorealizaciyaVNatalnoyKarteZhenshchiny />} />
          <Route path="/astrologicheskaya-sovmestimost" element={<AstrologicheskayaSovmestimost />} />
          <Route path="/neurozen" element={<Neurozen />} />
          <Route path="/skidki" element={<Skidki />} />
          <Route path="/12-dom-v-natalnoj-karte" element={<DvenadtsatyiDomGoroskopa />} />
          <Route path="/11-dom-v-natalnoj-karte" element={<OdinnadcatyiDomGoroskopa />} />
          <Route path="/10-dom-v-natalnoj-karte" element={<DesyatyiDomGoroskopa />} />
          <Route path="/9-dom-v-natalnoj-karte" element={<DevyatyiDomGoroskopa />} />
          <Route path="/8-dom-v-natalnoj-karte" element={<VosmoyDomGoroskopa />} />
          <Route path="/7-dom-goroskopa" element={<SedmoyDomGoroskopa />} />
          <Route path="/shestoy-dom-goroskopa" element={<ShestoyDomGoroskopa />} />
          <Route path="/4-dom-goroskopa" element={<ChetvertyiDomGoroskopa />} />
          <Route path="/5-dom-goroskopa" element={<PyatyiDomGoroskopa />} />
          <Route path="/3-dom-goroskopa" element={<TretiDomGoroskopa />} />
          <Route path="/2-dom-v-natalnoy-karte-aspekty-tranzity" element={<VtoroyDomNatalnayKarta />} />
          <Route path="/pervyi-dom-goroskopa-upravitel-aspekty" element={<PervyiDomGoroskopa />} />
          <Route path="/deti-v-natalnoy-karte-kogda-i-skolko" element={<DetiVNatalnoyKarte />} />
          <Route path="/matrica-sudby-22-arkana-besplatno" element={<MatrixSudby22Arkana />} />
          <Route path="/7-dom-v-natalnoj-karte-otnosheniya-i-razryvy" element={<SeventhHouse />} />
          <Route path="/matrica-sudby-rasschitat" element={<MatrixSudby />} />
          <Route path="/talanty-v-goroskope-tehnar-ili-gumanitarij" element={<TalentsInHoroscope />} />
          <Route path="/klyuchevye-astrologicheskie-sobytiya-2026" element={<AstrologicalEvents2026 />} />
          <Route path="/novyj-god-2026-v-chem-vstrechat-po-znaku-zodiaka" element={<NovyjGod2026 />} />
          <Route path="/klyuchevye-astrologicheskie-sobytiya-dekabrya-2025" element={<DecemberEvents2025 />} />
          <Route path="/razvody-v-astrologii-gde-iskat" element={<DivorceInAstrology />} />
          <Route path="/tranzity-k-natalnoj-karte-i-ih-vliyanie" element={<Tranzity />} />
          <Route path="/chislo-doma-i-kvartiry-vliyanie-na-dengi-i-son" element={<ChisloDoma />} />
          <Route path="/pokazateli-deneg-i-bogatstva-v-matrice-sudby" element={<PоказателиDeneg />} />
          <Route path="/sovmestimost-dlya-dolgih-otnosheniy" element={<SovmestimostDolgih />} />
          <Route path="/chislo-sudby-kak-primenit" element={<ChisloSudby />} />
          <Route path="/formulaevents" element={<FormulaEvents />} />
          <Route path="/solar" element={<Solar />} />
          <Route path="/formuladushi" element={<FormulaDushi />} />
          <Route path="/synastry" element={<Synastry />} />
          <Route path="/natalchart" element={<NatalChart />} />
          <Route path="/natal-chart-calculator" element={<NatalChartCalculator />} />
          <Route path="/dataprocessingpolicy" element={<DataProcessingPolicy />} />
          <Route path="/publicoffer" element={<PublicOffer />} />
          <Route path="/dataprocessing" element={<DataProcessing />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="/:slug" element={<LiveArticle />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
