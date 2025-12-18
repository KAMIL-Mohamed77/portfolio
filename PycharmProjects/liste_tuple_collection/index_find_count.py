# Les collections : listes / Tuples
# index, find et count

#
noms = ["Jean","Sophie","Martin", "Christophe","Zoe", "Martin"]

element_cherche = "Martin"
nb_occurences = noms.count(element_cherche)
print(f"nb_occurences du {element_cherche} est", nb_occurences)
if nb_occurences > 0:
    index_occurences = 0
    for i in range(nb_occurences):
        index_occurences = noms.index(element_cherche, index_occurences)
        print(element_cherche, "trouvé à l'index ", index_occurences)
        index_occurences += 1
else:
    print("L'elément n'est pas dans la collection")