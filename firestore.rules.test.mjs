
import { readFileSync } from 'node:fs';

import {
  initializeTestEnvironment,
  assertSucceeds,
  assertFails
} from '@firebase/rules-unit-testing';

import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  collection,
  getDocs,
   query,
  where
} from 'firebase/firestore';

const testEnv = await initializeTestEnvironment({
  projectId: 'moviematch-2ed53',
  firestore: {
    host: '127.0.0.1',
    port: 8080,
    rules: readFileSync('firestore.rules', 'utf8')
  }
});

try {
  await testEnv.clearFirestore();

  // Préparer les comptes de test
  await testEnv.withSecurityRulesDisabled(async context => {
    const db = context.firestore();

    await setDoc(doc(db, 'users/userA'), {
      uid: 'userA',
      role: 'user',
      isActive: true
    });

    await setDoc(doc(db, 'users/userB'), {
      uid: 'userB',
      role: 'user',
      isActive: true
    });

    await setDoc(doc(db, 'users/adminA'), {
      uid: 'adminA',
      role: 'admin',
      isActive: true
    });
  });

  const userA = testEnv.authenticatedContext('userA', {
    email: 'userA@test.com'
  }).firestore();

  const userB = testEnv.authenticatedContext('userB', {
    email: 'userB@test.com'
  }).firestore();

  const newUser = testEnv.authenticatedContext('newUser', {
    email: 'newUser@test.com'
  }).firestore();

  const admin = testEnv.authenticatedContext('adminA', {
    email: 'adminA@test.com'
  }).firestore();

  console.log('\n--- TESTS DES REGLES FIRESTORE ---\n');

  // TEST 1 : lire son propre profil
  await assertSucceeds(getDoc(doc(userA, 'users/userA')));
  console.log('OK 1 - Lecture de son propre profil');

  // TEST 2 : lire le profil d'un autre utilisateur
  await assertFails(getDoc(doc(userA, 'users/userB')));
  console.log('OK 2 - Lecture du profil d un autre refusee');

  // TEST 3 : créer son propre profil
  await assertSucceeds(
    setDoc(doc(newUser, 'users/newUser'), {
      uid: 'newUser',
      nom: 'Test',
      prenom: 'User',
      age: 22,
      email: 'newUser@test.com',
      role: 'user',
      isActive: true,
      createdAt: new Date()
    })
  );
  console.log('OK 3 - Creation de son propre profil');

  // TEST 4 : essayer de devenir administrateur
  await assertFails(
    updateDoc(doc(userA, 'users/userA'), {
      role: 'admin'
    })
  );
  console.log('OK 4 - Modification du role refusee');

  // TEST 5 : ajouter son propre favori
  await assertSucceeds(
    setDoc(doc(userA, 'favorites/favA'), {
      id: 'favA',
      userId: 'userA',
      movieId: 101,
      source: 'tmdb',
      addedAt: new Date()
    })
  );
  console.log('OK 5 - Ajout de son propre favori');

  // TEST 6 : lire le favori d'un autre utilisateur
  await assertFails(getDoc(doc(userB, 'favorites/favA')));
  console.log('OK 6 - Lecture du favori d un autre refusee');

  // TEST 7 : supprimer le favori d'un autre utilisateur
  await assertFails(deleteDoc(doc(userB, 'favorites/favA')));
  console.log('OK 7 - Suppression du favori d un autre refusee');

  // TEST 8 : consulter les films
  await assertSucceeds(getDocs(collection(userA, 'movies')));
  console.log('OK 8 - Lecture des films autorisee');

  // TEST 9 : un utilisateur ne peut pas ajouter un film
  await assertFails(
    setDoc(doc(userA, 'movies/101'), {
      id: 101,
      title: 'Film test',
      overview: 'Description test',
      releaseDate: '2026-01-01',
      genreIds: [1],
      actorIds: [2],
      posterPath: '/test.jpg',
      source: 'admin',
      createdAt: new Date()
    })
  );
  console.log('OK 9 - Ajout de film par utilisateur refuse');

  // Préparer des profils Matching pour les tests
  await testEnv.withSecurityRulesDisabled(async context => {
    const db = context.firestore();

    await setDoc(doc(db, 'matchingProfiles/userB'), {
      userId: 'userB',
      nom: 'Test',
      prenom: 'Actif',
      favoriteMovieIds: [101],
      genreIds: [1],
      actorIds: [2],
      favoriteYears: [2020],
      isActive: true,
      updatedAt: new Date()
    });

    await setDoc(doc(db, 'matchingProfiles/userC'), {
      userId: 'userC',
      nom: 'Test',
      prenom: 'Inactif',
      favoriteMovieIds: [102],
      genreIds: [2],
      actorIds: [3],
      favoriteYears: [2021],
      isActive: false,
      updatedAt: new Date()
    });
  });

  // TEST 13 : créer son propre profil Matching
  await assertSucceeds(
    setDoc(doc(userA, 'matchingProfiles/userA'), {
      userId: 'userA',
      nom: 'Test',
      prenom: 'User',
      favoriteMovieIds: [101],
      genreIds: [1],
      actorIds: [2],
      favoriteYears: [2020],
      isActive: true,
      updatedAt: new Date()
    })
  );
  console.log('OK 13 - Creation de son propre profil Matching');

  // TEST 14 : lire les profils actifs avec un filtre
  await assertSucceeds(
    getDocs(query(
      collection(userA, 'matchingProfiles'),
      where('isActive', '==', true)
    ))
  );
  console.log('OK 14 - Lecture des profils Matching actifs');

  // TEST 15 : lire un profil désactivé
  await assertFails(
    getDoc(doc(userA, 'matchingProfiles/userC'))
  );
  console.log('OK 15 - Lecture d un profil Matching desactivee refusee');

  // TEST 16 : modifier soi-même son statut Matching
  await assertFails(
    updateDoc(doc(userA, 'matchingProfiles/userA'), {
      isActive: false
    })
  );
  console.log('OK 16 - Modification de son statut Matching refusee');

  // TEST 17 : l'administrateur peut désactiver un profil Matching
  await assertSucceeds(
    updateDoc(doc(admin, 'matchingProfiles/userB'), {
      isActive: false
    })
  );
  console.log('OK 17 - Desactivation du profil Matching par admin');


  // TEST 10 : consulter tous les utilisateurs en tant qu'admin
  await assertSucceeds(getDocs(collection(admin, 'users')));
  console.log('OK 10 - Consultation des utilisateurs par admin');

  // TEST 11 : désactiver un utilisateur en tant qu'admin
  await assertSucceeds(
    updateDoc(doc(admin, 'users/userB'), {
      isActive: false
    })
  );
  console.log('OK 11 - Desactivation par admin');

  // TEST 12 : ajouter un film en tant qu'admin
  await assertSucceeds(
    setDoc(doc(admin, 'movies/101'), {
      id: 101,
      title: 'Film test',
      overview: 'Description test',
      releaseDate: '2026-01-01',
      genreIds: [1],
      actorIds: [2],
      posterPath: '/test.jpg',
      source: 'admin',
      createdAt: new Date()
    })
  );
  console.log('OK 12 - Ajout de film par admin');

  console.log('\nTous les tests ont ete executes avec succes !');

} finally {
  await testEnv.cleanup();
}
