# LES COLLECTIONS: LISTES / TUPLES
# Les compréhensions de listes

#
noms = ["Jean", "Sophie","Martin", "Christophe","Zoe","Martin"]

longeur_noms = [len(nom) for nom in noms if len(nom) < 10]
#noms_avec_e = [nom for nom in noms if "e" not in nom]

print(longeur_noms)