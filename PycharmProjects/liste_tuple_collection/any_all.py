# Les collections : listes / Tuples
# Any et All
# Any : Quelconque / n'importe quel
# All : Tous

#
noms = ["Jean","Sophie", "Martin", "Christophe","Zoe","Martin"]

''' a= [True, False,True,True]
print(any(a))
print(all(a))'''

''' 
found = False
for nom in noms:
    if "j" in nom.lower():
        found = True
        break

if found:
    print("Trouvé")
else:
    print("Non trouvé")'''

#noms_avec_z = [nom for nom in noms if "z" in nom.lower()]
noms_avec_z =any([True if "z" in nom.lower() else False for nom in noms])
if noms_avec_z:
    print("Trouvé")
else:
    print("Non trouvé")
#print(all(noms_avec_z))
