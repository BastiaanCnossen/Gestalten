# Descendability
## Injections of Gestalten
$\DeclareMathOperator{\StRing}{StRing}\DeclareMathOperator{\Gest}{Gest}$
**Definition:** We say a map $f\colon Y \to X$ of Gestalten is *injective* if its diagonal $\Delta_f\colon Y \to Y \times_X Y$ is an isomorphism. Equivalently, the Čech nerve of $f$ is constant.

Recall:
- For $f\colon A \to B$ in $\StRing$, we have maps $f_{m-1}^*\colon A_m \to B_m$, and we write $(B/A)_m = f_{m,*}(\unit_B) \in A_{m+1}$.
- We say $f\colon A \to B$ is *$n$-prim* if $f^*_{m-1}\colon \unit \to (B/A)_m$ has an internal right adjoint $f_{m-1,*}$ in $A_{m+1}$ for all $m \geq n+1$.
- We say $f$ is *$n$-proper* if $f$ and all its codiagonals are $n$-prim.

**Proposition:** Let $A \in \StRing$.
(1) If $B \in \StRing_{A/}$ is countably presented and $n$-affine, then it is $n$-proper.
(2) The collection of $n$-prim objects in $\StRing_{A/}$ is closed under all filtered colimits, and they are computed levelwise.
(3) If $f\colon A \to B$ is $n$-prim and $g\colon A \to C$ is any map, then $f'\colon C \to B \otimes_A C$ is also $n$-prim, and we have$$g_m^*(B/A)_m = (B\otimes_A C/C)_m$$for $m \geq n$.
(4) If $f\colon A \to B$ and $g\colon B \to C$ are $n$-prim, then $g \circ f$ is $n$-prim.

**Lemma:** Let $f\colon A \to B$ be an $n$-prim map. Then we have$$(B \otimes_A B/A)_n \cong (B/A)_n \otimes_{A_{n+1}} (B/A)_n.$$**Proof:** Let $\pr\colon B \to B \otimes_A B$ be one of the two (op)projections. Then $B \otimes_A B$ is an $A$-algebra via the composite$$A \xrightarrow{f} B \xrightarrow{\pr} B \otimes_A B.$$Then we compute$$(B\otimes_A B/A)_n = (\pr \circ f)_{n,*}(\unit) = f_{n,*}(\pr_{n,*}(\unit)) = f_{n,*}((B \otimes_A B/B)_n).$$Using that $\pr$ is the (co)base change of the $n$-prim map $f$ along itself, we see that$$(B \otimes_A B/B) = f_n^*((B/A)_n),$$and so$$(B \otimes_A B/A)_n = f_{n,*}f_n^*((B/A)_n) = (B/A)_n \otimes_{A_{n+1}} f_{n,*}(\unit) = (B/A)_n \otimes_{A_{n+1}} (B/A)_n.$$

**Proposition:** Let $f\colon Y \to X$ be an injective map of Gestalten. Then $f$ is $n$-prim if and only if it is $n$-proper. In this case, $f$ is $n$-affine and $(\Oo(Y)/\Oo(X))_n$ is an idempotent algebra in $\Oo(X)_{n+1}$. This assignment produces an equivalence$$\{\text{$n$-proper injections $Z \to X$}\} \leftrightarrow \{\text{Idempotent algebras in $\Oo(X)_{n+1}$}\}.$$**Proof:** First claim is clear (as all diagonals are isos, which are automatically $n$-prim). By Künneth (i.e. the previous lemma), we see that the diagonal of $f$ induces an isomorphism $$(\Oo(Y)/\Oo(X))_n \otimes_{\Oo(X)_{n+1}} (\Oo(Y)/\Oo(X))_n \cong (\Oo(Y \otimes_X Y)/\Oo(X))_n \iso (\Oo(Y)/\Oo(X))_n.$$This produces a functor of posets between both sides. Since both sides are posets, it remains to show that this map is injective and surjective.

Let us construct an inverse map. Given an idempotent algebra $A$ in $\Oo(X)_{n+1}$, consider $Z := \Gest_X(A)$, the $n$-affine Gestalt over $X$. Since the inclusion $\CAlg(\Oo(X)_{n+1})\catop \hookrightarrow \Gest_X$ preserves tensor products, the diagonal $Z \to Z \times_X Z$ corresponds to the codiagonal $A \otimes_{\Oo(X)_{n+1}} A \to A$ in $\CAlg(\Oo(X)_{n+1})$. By assumption on $A$, this is an isomorphism, hence $Z \to X$ is an injection.

Let $A_m := (\Oo(Z)/\Oo(X))_m$. Then $A_m$ is idempotent for all $m \geq n$. By affineness, we have$$\Oo(Z)_{m+1} = \Mod_{A_m}(\Oo(X)_{m+1}).$$Then we obtain an internal adjunction in $\Mod_{\Oo(X)_{m+1}}(1\Pr)$ of the form $$A_m \otimes -\colon \Oo(X) \rightleftarrows \Mod_{A_m}(\Oo(X)_{n+1}),$$with the right adjoint being fully faithful (due to $A_m$ being idempotent.) After applying the functor $\Mod_{\Oo(X)_{m+1}}(1\Pr) \to \Oo(X)_{m+2}$, this is still an internal adjunction, which now takes the form$$\unit \rightleftarrows (\Oo(Z)/\Oo(X))_{m+1}.$$We deduce that the map $Z \to X$ is $n$-prim.

Now, we show that going back and forth gives the identity. It is clear that we have$$(\Oo(\Gest_X(A))/\Oo(X))_n = A.$$So it remains to show injectivity. By base change, it is enough to show that for any $n$-proper injection $Z \to X$ satisfying $(\Oo(Z)/\Oo(X))_n \cong \unit$ is an isomorphism. (Indeed, we may always factor $Z \to X$ through $Y = \Gest_X(A_n)$ with $A_n := (\Oo(Z)/\Oo(X))_n$. Then $Z \to Y$ is again $n$-proper and satisfies the condition, and we wish to show it is an isomorphism.)

So, let $i\colon Z \hookrightarrow X$ be an $n$-prim injection satisfying $\unit \iso (\Oo(Z)/\Oo(X))_n$. We prove by induction on $m \geq n$ that we have $\unit \iso (\Oo(Z)/\Oo(X))_m$. By assumption it holds for $m = n$. Assume the claim for $m-1$. By assumption on $i$, the map$$i_m^*\colon \unit_X \to (\Oo(Z)/\Oo(X))_m$$has an internal right adjoint $i_{m,*}$ in $\Oo(X)_{m+1}$, and by the induction hypothesis the unit of this adjunction $\unit \to (\Oo(Z)/\Oo(X))_{m-1}$ is an isomorphism in $\End_{\Oo(X)_{m+1}}(\unit) = \Oo(X)_m.$ So the map $\unit \to (\Oo(Z)/\Oo(X))_m$ is a colocalization in $\Oo(X)_{m+1}$, and $i_{m,*}i_m^* = \id$. In particular $\unit$ is a retract of $(\Oo(Z)/\Oo(X))_m$, and consequently the map $\unit \to (\Oo(Z)/\Oo(X))_m$ is a retract of the isomorphism$$(\Oo(Z)/\Oo(X))_m \iso (\Oo(Z)/\Oo(X))_m \otimes (\Oo(Z)/\Oo(X))_m,$$hence it is an isomorphism. This proves the claim.

**Definition:** A map of Gestalten is called a *closed immersion* if it is a 0-prim injection. Closed immersions $Z \hookrightarrow X$ are classified by idempotent algebras in $\Oo(X)_1$.

**Example:** Consider $\Z[\frac{1}{p}] \in D(\Z)$. Then the map $\Gest(\Z[\frac{1}{p}]) \hookrightarrow \Gest(\Z)$ is a *closed* immersion.

Recall that a map $f\colon A \to B$ in $\StRing$ is *$n$-suave* if for all $m \geq n+1$ the map $f^*_{m-1}\colon \unit \to (B/A)_m$ admits a left adjoint $f_{m-1,\sharp}$ in $A_{m+1}$, and moreover, for $m \geq n$, the map$$f_{m-1,!}\colon (B/A)^!_m := f_{m,\sharp}(\unit) \to \unit_A$$ admits a right adjoint $f_{m-1}^*$ in $A_{m+1}$. We say $f$ is *$n$-étale* if all its codiagonals are $n$-suave. Also recall:

**Proposition:** Let $A \in StRing$.
(1) If $f\colon A \to B$ is $n$-suave and $g\colon A \to C$, then $C \to B\otimes_A C$ is $n$-suave and we have$$g^*_m(B/A)_m = (B \otimes_A C/C)_m.$$
(2) Suave maps compose.

**Proposition:** Let $A \in \StRing$.
(1) The collection of $n$-suave $B \in \StRing_{A/}$ is stable under all countable limits. Moreover, for a countable diagram $i \mapsto B_i$ in $\StRing_{A/}^{n\text{-suave}}$, we have$$(\lim_i B_i/A)^!_m \simeq \colim_i (B_i/A)^!_m \in A_{m+1}$$for all $m \geq n$.
(2) For any $g\colon A \to C$, the functor $-\otimes_A C\colon \StRing_{A/} \to \StRing_{C/}$ commutes with countable limits of $n$-suave Stefanich algebras.

**Lemma:** Let $f\colon A \to B$ be $n$-suave. Then we have$$(B \otimes_A B/A)^!_n \cong (B/A)^!_n \otimes_{A_{n+1}} (B/A)^!_n.$$Note that $(B/A)_n^!$ is a cocommutative coalgebra (since the left adjoint $f_{n+1,\sharp}$ is oplax symmetric monoidal.)

**Proposition:** Let $f\colon Y \to X$ be an injective map of Gestalten. Then $f$ is $n$-suave if and only if it is $n$-étale. In this case $(\Oo(Y)/\Oo(X))^!_n$ is an idempotent coalgebra in $\Oo(X)_{n+1}$. Moreover, this assignment defines a bijection of posets$$\{\text{$n$-étale injections $U \hookrightarrow X$}\} \leftrightarrow \{\text{Idempotent coalgebras in $\Oo(X)_{n+1}$}\}.$$The inverse sends $C$ to $\Gest_X(\mathrm{coMod}_C(\Oo(X)_{n+1}))$.
**Proof:** As $\Delta_f$ is an isomorphism, all iterated diagonals of $f$ are isomorphisms, and isomorphisms are $n$-suave, so $n$-suave is equivalent to $n$-étale.

Assume $f$ is $n$-suave. By the Künneth lemma above, $$(\Oo(Y \times_X Y)/\Oo(X))^!_n \simeq (\Oo(Y)/\Oo(X))_n \otimes_{\Oo(X)_{n+1}} (\Oo(Y)/\Oo(X))_n,$$ and by injectivity it is an idempotent coalgebra.

On the other hand, let $C$ be an idempotent coalgebra in $\Oo(X)_{n+1}$. The comodules over $C$ form a full subcategory for which $- \otimes C$ provides a symmetric monoidal right adjoint $\mathrm{coMod}_C(\Oo(X)_{n+1}) \rightleftarrows \Oo(X)_{n+1}$. Passing to the corresponding $(n+1)$-affine Gestalt yields an $n$-étale injection $U \hookrightarrow X$ with $(\Oo(U)/\Oo(X))^!_n = C$.

Again by base change, it is enough to prove injectivity at the unit. Assume $U \to X$ is an $n$-étale injection such that $(\Oo(U)/\Oo(X))^!_n \simeq \unit_X$. We prove by induction that $(\Oo(U)/\Oo(X))^!_m = \unit_X$ for all $m \geq n$; assume it holds for $m$. As $j$ is $n$-suave, the map $j_{m,!}\colon (\Oo(U)/\Oo(X))^!_{m+1} \to \unit_X$ admits a right adjoint $j^!_m$ in $\Oo(X)_{m+2}$. The composite$$\unit \xrightarrow{j^!_m} (\Oo(U)/\Oo(X))^!_{m+1} \xrightarrow{j_{m,!}} \unit_X$$is, as an object of $\End_{\Oo(X)_{m+2}}(\unit) = \Oo(X)_{m+1}$, given by $(\Oo(U)/\Oo(X))^!_m$, and the counit of the adjunction is $j_{m-1,!}\colon (\Oo(U)/\Oo(X))^!_m \iso \unit_X$. Therefore $j_{m,!}$ is a localization and $j_{m,!} \circ j^!_m \simeq \id$. Then, as $\unit$ is a retract of the idempotent $(\Oo(U)/\Oo(X))^!_{m+1}$, they are isomorphic.

**Definition:** A map of Gestalten is called an *open immersion* if it is a 0-étale injection. Open immersions $U \hookrightarrow X$ are classified by idempotent coalgebras in $\Oo(X)_1$.

## Complements

**Definition:** Let $f\colon Y \to X$ be a morphism of Gestalten. We define its *complement* to be the subpresheaf of the Yoneda $Y(X)$ given by$$(Y/X)(S) = \{S \to X \mid S \times_X Y = \emptyset\} \subseteq \Hom_{\Gest}(S,X).$$If this presheaf is representable by some object $Z \to X$, we call this the *complement* of $Y$ in $X$.

**Remark:** In general the complement $X \setminus Y$ need not be representable. If $f$ lies in $\Gest^{n\text{-ét}}$ for some $n$, then by topos-theoretic arguments $X \setminus Y$ is representable.

**Proposition:** Let $j\colon U \hookrightarrow X$ be an $n$-étale injection, corresponding to some idempotent coalgebra $C$ in $\Oo(X)_{n+1}$. Define$$A := \cofib(C \to \unit).$$Then $A$ is an idempotent algebra, and the inclusion $\Gest_X(A) \hookrightarrow X$ is the complement of $U$.

If instead we have an $n$-proper injection $i\colon Z \hookrightarrow X$, one regards $i$ as $(n+1)$-étale by ambidexterity and applies the above one level higher to obtain its complement.

**Proof:** Since the tensor product preserves cofibers in both variables, we have$$A \otimes C = \cofib(C \otimes C \to C) = 0,$$and thus$$A \otimes A = \cofib(A \otimes C \to A) = \cofib(0 \to A) = A.$$It follows that $A$ has a unique structure of an idempotent algebra. Let $g\colon S \to X$ be a map. Then $S \times_X U \hookrightarrow S$ is an $n$-étale injection satisfying$$(\Oo(S \times_X U)/\Oo(X))^!_n = g_n^*(C).$$It follows that $S \times_X U$ is empty if and only if $g_n^*C = 0$.

Now, note that a map $S \to X$ factors through the injection $\Gest_X(A) \hookrightarrow X$ if and only if the map projection map $S \times_X \Gest_X(A) \to S$ is an isomorphism. This is certainly the case if $S \times_X U = \emptyset$. Conversely, assume that $S \to X$ factors through $\Gest_X(A)$. Then$$g_n^*(C) = g_n^*(\unit) \otimes g_n^*(C) = g_n^*(A) \otimes g_n^*(C) = g_n^*(A \otimes C) = 0$$ as desired.

**Warning:** The passage $C \mapsto A = \cofib(C \to \unit)$ is not reversible outside the stable setting (which can only occur at $n = 0$): it may happen that $A = 0$ even though $C \to \unit$ is not an isomorphism. So an open immersion can have empty closed complement without being everything.

**Corollary:** The complement of an open immersion always yields a closed immersion. The converse holds in stable Gestalten.

**Example:** The map $\Gest(\Z[\frac{1}{p}]) \to \Gest(\Z)$ is a closed immersion.
Since $D(\Z)$ is stable, the complement corresponds to the idempotent coalgebra$$C := \cofib(\Z \to \Z[\frac{1}{p}]).$$So the complement of $\Gest(\Z[\frac{1}{p}])$ is the Gestalt corresponding to the category$$\mathrm{coMod}_C(D(\Z)) = \{M \mid M \otimes \Z[\frac{1}{p}] = 0\} \iso \D(\Z)^{\wedge}_p.$$
## Surjections of Gestalten

**Definition:** We say that a map $g\colon Y \to X$ is *surjective* or a *cover* if the map$$\im(g) := \colim_{[m] \in \simp\catop} (Y^{\times_X (m+1)}) \hookrightarrow X$$is an isomorphism. If $g$ is $n$-étale, this is precisely the condition of being a cover in the countable topos $\Gest^{n\text{-ét}}_{/X}$.

**Proposition:** Let $f\colon Y \to X$ be an $n$-suave map of eventually étale Gestalten. Then the image of $f$ is an $n$-suave injection $U \hookrightarrow X$.
**Proof:** The map $Y^{\times_X(n+1)} \to X$ is $n$-suave by induction and base change, hence also the map $U \to X$ is $n$-suave since $n$-suave maps closed under colimits.

**Remark:** Scholze does not state the assumption that $f$ is eventually étale, nor does he give a proof that the image is injective in general; one should assume that we are always working in some topos. We will henceforth assume that we always work in $\Gest^{k\text{-affine}}$ for $k$ large enough.

**Proposition:** Let $f\colon Y \to X$ be an $n$-suave map of Gestalten. Then the following are equivalent:
(1) $f$ is surjective
(2) We have $$\colim_{[m]} (\Oo(Y^{\times_X (m+1)})/\Oo(X))^!_n \iso \unit.$$(3) We have$$\colim_{[m]} ((\Oo(Y)/\Oo(X))^!_n)^{\otimes (m+1)} \iso \unit.$$(4) The map $f_n^*\colon \Oo(X)_{n+1} \to \Oo(Y)_{n+1}$ is conservative.
**Proof:** $(1) \iff (2)$ Consider the epi-mono factorization $Y \twoheadrightarrow U \hookrightarrow X$ of $f$. Then $f$ is surjective if and only if $U \to X$ is an isomorphism. The map $U \hookrightarrow X$ is an $n$-suave injection, hence $n$-affine. So it is an isomorphism if and only if it is an isomorphism on $(\Oo(-)/\Oo(X))_{n}$, which is claim (2).
$(2) \iff (3)$ is clear
$(1) \implies (4)$ is a general fact about covers
$(4) \implies (3)$ it suffices to prove that the map is an isomorphism after base change to $\Oo(Y)_{n+1}$. But then the projection map $Y \otimes_X Y \to X$ is split (via the diagonal), and so the colimit system is a simplicial object with extra degeneracies, so it is a colimit diagram.

For $n = 0$ these conditions are easy to check. For higher $n$ it becomes harder, and one wants a criterion in terms of *generation*. Roughly, being a cover is closely related to the functor$$f_{n-1,!}\colon \Hom_{\Oo(X)_{n+1}}(\unit,(\Oo(Y)/\Oo(X))^!_n) \to \Oo(X)_n$$generating the target quickly. Note that if $f$ is in addition $(n-1)$-proper, then the source identifies with $\Oo(Y)_n$ and the displayed functor with $f_{n-1,*}\colon \Oo(Y)_n \to \Oo(X)_n$.

**Lemma (Gaiotto--Johnson-Freyd):** Consider $\bbC \in 2\Pr$. Let $X,Y \in \bbC,$ and assume that there exist maps $F\colon Y \to X$ and $G \colon X \to Y$ such that the map $\id_Y$ is a retract of $GF$ in $\Hom_{\bbC}(Y,Y)$. Then $Y$ lies in the $1\Pr$-linear subcategory of $\bbC$ generated by $X$.
**Proof:** We may replace $\bbC$ by the $1\Pr$-linear subcategory atomically generated by $X$ and $Y$, so we may assume $X$ is atomic in $\bbC$. Let $i\colon \bbC_X \subset \bbC$ be the subcategory generated by $X$; it admits a linear right adjoint $i^R\colon \bbC \to \bbC_X$, and we set $Y' := i^R(Y) \in \bbC_X$, also regarded as an object of $\bbC$ via $i$. There is a comparison map $H\colon Y' \to Y$, which we want to show is an isomorphism.

Applying $i^R$ to $F$ and $G$, the object $Y'$ inherits maps $F'\colon Y' \to X$ and $G'\colon X \to Y'$ such that $\id_{Y'}$ is a retract of $G'F'$.

By Yoneda we may assume $\bbC = 1\Pr$, so that $X, Y, Y'$ are presentable categories and we want to show that $H\colon Y' \to Y$ is an isomorphism of categories. Every object $y \in Y$ is a retract$$y \to GF(y) = H(G'F(y)) \to y,$$so every object of $Y$ is a retract of an object in the image of $H$. It therefore suffices to prove that $H$ is fully faithful. We first prove this on the image of $G'$. Let $x_1,x_2 \in X$. The composite$$\Map_Y(Gx_1,Gx_2) \xrightarrow{F} \Map_X(FGx_1,FGx_2) \xrightarrow{G} \Map_Y(GFGx_1,GFGx_2) \to \Map_Y(Gx_1,Gx_2),$$where the last map uses the two structure maps of the retraction $\id_Y \Rightarrow GF \Rightarrow \id_Y$, is the identity. Hence the mapping anima $\Map_Y(Gx_1,Gx_2)$ is a retract of $\Map_X(FGx_1,FGx_2)$. Similarly, $\Map_{Y'}(G'x_1,G'x_2)$ is a retract of $\Map_X(F'G'x_1,F'G'x_2)$. But $F'G' = FG$, so both sides are exhibited as the *same* retract of the *same* anima $\Map_X(FGx_1,FGx_2)$, compatibly with $H$ (via $G$ and $G'$ on one side and $F$ and $F'$ on the other), and so $H$ induces an isomorphism $\Map_{Y'}(G'x_1,G'x_2) \iso \Map_Y(Gx_1,Gx_2)$ between them. Since every object of $Y$ is a retract of one in the image of $G$ (as it is a retract of one in the image of $H$, and $H$ factors through the image of $G'$ up to the comparison map), this shows $H$ is fully faithful, hence an isomorphism.

**Proposition:** Let $f\colon Y \to X$ be $n$-suave, $n \geq 1$. Consider the map$$\colim_{[m] \in \simp\catop} \Hom_{\Oo(X)_{n+1}}(\unit, (\Oo(Y^{\times_X m+1})/\Oo(X))^!_n) \to \Oo(X)_n \quad \in \quad 1\Pr.$$If $\unit$ is a retract of an object in the image of this functor, then $f$ is surjective.
**Proof:** Let $C := \colim_{[m] \in \simp\catop} (\Oo(Y^{\times_X m+1})/\Oo(X))^!_n)$. This object is an idempotent coalgebra, and it corresponds to the image of $f$. Denote by $F\colon C \to \unit$ the counit of the adjuntion. By hypothesis, $\unit$ is a retract of something in the image of the map$$F\colon \Hom_{\Oo(X)_{n+1}}(\unit,C) \to \Hom_{\Oo(X)_{n+1}
}(\unit,\unit) = \Oo(X)_n.$$In particular, there is a map $G\colon \unit \to C$ such that $\id$ is a retract of $GF$. By the lemma, $\unit$ lies in the $1\Pr$-linear subcategory generated by $C$, and in particular $\unit$ is a comodule over $C$. We deduce that$$\Oo(X)_{n+1} = \mathrm{coMod}_{C}(\Oo(X)_{n+1}),$$hence $C = \unit$.

**Proposition** Let $n \geq 1$ and let $X$ be an $n$-prim Gestalt (or, more generally, assume that the map $n\Pr \to \Oo(X)_{n+1}$ has a colimit-preserving right adjoint). Let $f\colon Y \to X$ be an $n$-suave surjection. Then we have$$\colim_{[m] \in \simp} \Hom(\unit, (\Oo(Y^{\times_X m+1})/\Oo(X))^!_n) \iso \Oo(X)_n.$$Moreover, the image of $f_{n-1,!}$ generates $\Oo(X)_n$ under simplicial colimits.
**Proof:** The colimit-preserving right adjoint is $\Hom_{\Oo(X)_{n+1}}(\unit,-)$, so the displayed isomorphism follows from condition (2) of the surjectivity criterion above.

Any $M \in \Oo(X)_n$ is the geometric realization of the simplicial object obtained by composing$$\Oo(X)_n \to \Hom_{\Oo(X)_{n+1}}(\unit,(\Oo(Y^{\times_X (\bullet+1)})/\Oo(X))^!_n) \to \Oo(X)_n,$$where the first map is the right adjoint (existing on underlying categories) of the second. This can be checked by conservativity after base change along $f$, where this bar resolution is split. This colimit takes values in the image of $f_{n-1,!}$.

**Corollary:** Let $f\colon Y \to X$ be a countably presented map, $n$-prim, which is eventually suave. Then the map $$Y \to \Gest_X((\Oo(Y)/\Oo(X))_n)$$is surjective. In particular, the map $Y \to X$ is surjective if and only if the map $\Gest_X((\Oo(Y)/\Oo(X))_n) \to X$ is surjective.
**Proof:** Replacing $X$ by $\Gest_X((\Oo(Y)/\Oo(X))_n)$, we may assume $(\Oo(Y)/\Oo(X))_n = \unit$.

Assume that $f$ is $m$-suave; without loss of generality $m \geq n+2$. We prove the claim by induction on $m$.

*Base case $m = n+2$:* Then by shifting we may assume $n = 0$, so $f_{0,*}(\unit) = \unit$. As $f$ is both $2$-prim (being $0$-prim) and $2$-suave, the object $(\Oo(Y)/\Oo(X))^!_2 \in \Oo(X)_3$ is dualizable with dual $(\Oo(Y)/\Oo(X))_2$. As $f$ is $1$-prim, the unit map $f_1^*\colon \unit \to (\Oo(Y)/\Oo(X))_2$ has a right adjoint $f_{1,*}$ in $\Oo(X)_3$, and hence dually the counit $f_{1,!}\colon (\Oo(Y)/\Oo(X))^!_2 \to \unit$ has a left adjoint $f^!_1$ in $\Oo(X)_3$. Moreover, dualizing identifies the composite$$\unit \xrightarrow{f^!_1} (\Oo(Y)/\Oo(X))^!_2 \xrightarrow{f_{1,!}} \unit \qquad\text{with}\qquad \unit \xrightarrow{f_1^*} (\Oo(Y)/\Oo(X))_2 \xrightarrow{f_{1,*}} \unit,$$which, as an object of $\Oo(X)_2 = \End_{\Oo(X)_3}(\unit)$, is given by tensoring with $f_{1,*}(\unit)$.

Now $f_{1,*}(\unit) \in \Oo(X)_2$ admits $\unit$ as a retract: the unit map $\unit \to f_{1,*}(\unit)$ has a right adjoint (as $f$ is $0$-prim), and the resulting composite $\unit \to f_{1,*}(\unit) \to \unit$ is given by tensoring with $f_{0,*}(\unit) = \unit$. It follows that $\unit \in \Oo(X)_2$ is a retract of an object in the image of$$f_{1,!}\colon \Hom_{\Oo(X)_3}(\unit,(\Oo(Y)/\Oo(X))^!_2) \to \Oo(X)_2,$$so the previous proposition (applied with $n=2$) shows that $f$ is surjective.

*Induction step:* Assume the claim holds for $(m-1)$-suave maps. Let $f$ be $n$-prim and $m$-suave. Let $Y' = \Gest_X((\Oo(Y)/\Oo(X))_{m-2})$ be the $(m-2)$-affine truncation of $Y$. By the base case, the map $Y \to Y'$ is surjective.

The map $g\colon Y' \to X$ is $(m-2)$-affine and still $n$-prim: for $k \leq m-2$ the unit map $\unit \to g_{k,*}(\unit)$ agrees with $\unit \to f_{k,*}(\unit)$, while for $k > m-2$ it has a right adjoint because $g$ is $(m-2)$-affine and countably presented.

So $g$ is $n$-prim and, being a countably presented $(m-2)$-affine map, $(m-2)$-proper. Therefore $g$ is $(m-1)$-suave by ambidexterity, and by induction $g\colon Y' \to X$ is surjective. As $Y \to Y'$ is surjective as well, the composite $Y \to X$ is surjective.

**Remark:** Scholze didn't assume countably presented, but we do not know how to prove it without this assumption.
## Descendability

**Definition:** Let $\bbC$ be a stably symmetric monoidal category and $R \in \Alg(\bbC)$.
(1) An object $M \in \bbC$ is *$R$-nilpotent* if it belongs to the thick $\otimes$-ideal $\mathrm{Thick}^{\otimes}(R)$ generated by $R$.
(2) We say $R$ is *descendable* if the unit $\unit \in \bbC$ is $R$-nilpotent.

**Proposition:** Let $R \in \Alg(\bbC)$ with $I = \fib(\unit \to R)$. The following are equivalent.
(1) $R$ is descendable.
(2) The map $I \to \unit$ is $\otimes$-nilpotent, i.e. $I^{\otimes N} \to \unit$ is null for some $N$.
(3) For some finite $m$, the unit map$$\unit \to \lim_{\simp_{\leq m}} R^{\otimes \bullet+1}$$into the $m$-th partial totalization of the Amitsur (cobar) complex of $R$ admits a retract.

**Corollary:** Let $f\colon Y \to X$ be a countably presented, $0$-prim and eventually suave map of stable Gestalten. Assume that $f_{0,*}(\unit) \in \Oo(X)_1$ is descendable. Then $f$ is surjective.
**Proof:** By the previous corollary we may assume that $Y$ is $0$-affine over $X$. In particular $f$ is $0$-proper, so we may identify $(\Oo(Y)/\Oo(X))^!_1 = (\Oo(Y)/\Oo(X))_1$ via ambidexterity, and similarly for the finite fiber powers of $Y$ over $X$. For each finite $m$, the functor$$\colim_{\simp^{op}_{\leq m}} \Hom_{\Oo(X)_2}(\unit,(\Oo(Y^{\times_X (\bullet+1)})/\Oo(X))^!_1) = \colim_{\simp^{op}_{\leq m}} (\Oo(Y^{\times_X (\bullet+1)})/\Oo(X))_1 \to \Oo(X)_1$$has a left adjoint, and the unit of the adjunction is the finite limit of the units at the individual levels, where we used that the indexing category is finite, and that finite limits agree with finite colimits in the stable $\Oo(X)_1$, so that this finite limit of left adjoints is again computed levelwise.

Evaluated at $\unit \in \Oo(X)_1$, this unit is the map$$\unit \to \lim_{\simp_{\leq m}} f_{0,*}(\unit)^{\otimes \bullet+1}$$into the $m$-th partial totalization of the Amitsur complex. By descendability of $f_{0,*}(\unit)$, there is some finite $m$ for which this map admits a retract. Then $\unit$ is a retract of an object in the image of the displayed functor, and the surjectivity criterion above shows that $f$ is surjective.

**Corollary:** Let $X$ be a $0$-prim stable Gestalt, and let $f\colon Y \to X$ be a countably presented, $0$-prim and eventually suave map. Then $f$ is surjective if and only if $f_{0,*}(\unit)$ is descendable in $\Oo(X)_1$.
**Proof:** The implication $\Leftarrow$ is the previous corollary. Conversely, assume $f$ is surjective. By the corollary above, we may assume $f$ is $0$-affine. The image of $f_{0,*}\colon \Oo(Y)_1 \to \Oo(X)_1$ is contained in $f_{0,*}(\unit)$-modules, so by the generation proposition above, every object of $\Oo(X)_1$, and in particular $\unit$, is a geometric realization of $f_{0,*}(\unit)$-modules. As $X$ is $0$-prim, the unit map $\unit \to \Oo(X)_1$ admits an internal right adjoint, namely $\Hom_{\Oo(X)_1}(\unit,-)$. Therefore the unit $\unit \in \Oo(X)_1$ is compact, so it is already a retract of a finite stage of this realization, i.e. a retract of an object of the thick subcategory generated by $f_{0,*}(\unit)$-modules. Thus $\unit \in \mathrm{Thick}^{\otimes}(f_{0,*}(\unit))$, which is descendability.
