import type { Turaszakasz } from "../types";

export const beolvasAdatok = (adatok: string[]): Turaszakasz[] => {
    return adatok.map(sor => {
        const [kezdo, veg, tav, emelk, lejt, pecset] = sor.split(';');
        return {
            kezdoPont: kezdo,
            vegPont: veg,
            tavolsag: parseFloat(tav.replace(',', '.')),
            emelkedes: parseInt(emelk),
            lejtes: parseInt(lejt),
            pecsetelohelyE: pecset === 'i'
        };
    });
};

export const getOsszHossz = (lista: Turaszakasz[]): number => 
    lista.reduce((acc, curr) => acc + curr.tavolsag, 0);

export const getLegrovidebbSzakasz = (lista: Turaszakasz[]): Turaszakasz => 
    lista.reduce((min, curr) => curr.tavolsag < min.tavolsag ? curr : min);

export function HianyosNev(szakasz: Turaszakasz): boolean {
    return szakasz.pecsetelohelyE && !szakasz.vegPont.toLowerCase().includes("pecsetelohely");
}

export const getLegmagasabbPont = (lista: Turaszakasz[], startMagassag: number) => {
    let aktualis = startMagassag;
    let maxM = startMagassag;
    let maxObj = lista[0];

    lista.forEach(s => {
        aktualis += (s.emelkedes - s.lejtes);
        if (aktualis > maxM) {
            maxM = aktualis;
            maxObj = s;
        }
    });
    return { szakasz: maxObj, magassag: maxM };
};