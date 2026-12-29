# (Countable) topos of Gestalten

## Recollections from last time

Given a map $f\colon A \to B$ of Stefanich rings, we say that $f$ is *$n$-suave* if the following two conditions hold:
(1) For all $m \geq n$, the map$$f_m^*\colon \unit = (A/A)_{m+1} \to (B/A)_{m+1}$$admits a left adjoint $f_{m,\sharp}$ in $A_{m+2}$. The counit provides a map of the form$$f_{m-1,!}: (B/A)^!_m := f_{m,\sharp}(\unit) \to \unit.$$
(2) For all $m \geq n$, the map $f_{m-1,!}$ admits a right adjoint $f_{m-1}^!$ in $A_{m+1}$.

We say that $f$ is *$n$-étale* if all its iterated codiagonals (including $f$) are $n$-suave.

**Remark:** (1) If $f\colon A \to B$ is $n$-suave and $g\colon A \to C$, then the base change is $n$-suave, and we have$$g_m^*(B/A)^!_m = (B\otimes_A C/C)^!_m.$$(2) The cobase change of $n$-étale maps are $n$-étale maps, and they satisfy right cancellation.

**Lemma:** Let $\bbC \in 2\Pr$ be a 2-presentable category, and let $I$ be a countable category.
(1) Consider $X_{\bullet}\colon I \to \bbC$, and let $F\colon Y \to \lim_{i \in I} X_i$ be a morphism in $\bbC$. Assume that each map $F_i := \pr_i \circ F\colon Y \to X_i$ admits a left adjoint $F_{i,\sharp}\colon X_i \to Y$. Then also $F$ admits a left adjoint $F_{\sharp}$, and we have$$F_{\sharp}F \simeq \colim_{i \in I} F_{i,\sharp} F_i$$in the category $\End_{\bbC}(Y)$.
(2) Given a map $G\colon\colim_{i \in I} X_i \to Y$, if $G_i := G \circ \iota_i$ admits a right adjoint, then so does $G$, and $G_*G \simeq \lim_{i \in I} G_{i,*}G_i$.
**Proof sketch:** Use the Yoneda embedding $\bbC(-,Z)\colon \bbC \to 1\Pr$ to reduce to the case $\bbC = 1\Pr$. (Yoneda detects and reflects adjunctions.) For this case, we use the description of countable limits in $1\Pr = \Pr^{L,\aleph_1}$, i.e. they are computed in $\PrL$.

**Proposition:** Let $A \in \StRing$, $n \geq 0$.
(1) The $n$-suave $A$-algebras are stable under countable colimits, and the functor$$B \mapsto (B/A)_m^!$$sends countable limits to countable colimits.
(2) For any map $g\colon A \to C$, the functor $- \otimes_A C \colon \StRing_{A/} \to \StRing_{C/}$ preserves limits of $n$-suave objects.
**Proof:** By shifting, we can assume that $m = 0$. Let $I$ be countable, and let $B_{\bullet}\colon I \to \StRing_{A/}$ such that each $A \to B_i$ is $0$-suave. Let $B := \lim_{i \in I}B_i$. By assumption, we have an adjunction $(B_i/A)_m \rightleftarrows \unit$ for each $i$. Since limits in $\StRing_{A/} \simeq \StRing(A)$ are computed pointwise, we may apply part (1) of the lemma to see that the map $\unit \to \lim_i (B_i/A)_m = (B/A)_m$ admits a left adjoint. Moreover, we have$$(B/A)^!_m \simeq \colim_{i \in I\catop} (B_i/A)^!_m \to \unit.$$So again using part (1) of the lemma we deduce that this map admits a right adjoint. This proves part (1).
For (2), consider $g\colon A \to C$. We need to show that the map$$(\lim_{i \in i} B_i) \otimes_A C \to \lim_{i \in I} (B_i \otimes_A C)$$ is an isomorphism. Since $0$-suave maps are stable under base change, we know that$$(B\otimes_A C/C)^!_m = g^*_{m+1}(B/A)^!_m = g^*_{m+1}(\colim_i B(i)/A)^!_m \simeq \colim_{i} g^*_{m+1}(B_i/A)^!_m = \colim_i (B_i \otimes_A C/C)^!_m.$$On the other hand, using part (1) we have that$$[(\lim_{i \in I} B_i \otimes_A C)/C]^!_m \simeq \colim_{i \in I\catop} (B_i \otimes_A C/C)^!_m$$This shows that both sides have the same $(-)^!_m$. But recall that for suave objects, we have $(B/A)_m \simeq ((B/A)^!_m)^{\vee}$, so it follows that also $[(\lim_{i \in i} B_i) \otimes_A C/C]_m \iso [\lim_{i \in I} (B_i \otimes_A C)]_m$, as desired.

## Countably topoi

Recall:
**Definition:** A *topos* is an accessible left exact localization of a presheaf category $\PSh(C)$, where $C$ is a small category.

Note that in particular every topos is presentable.

**Definition:** We say that a presentable category $\Xx \in \PrL$ *satisfies the Giraud axiom* if the following conditions are satisfied:
(1) Colimits are universal: given any map $f\colon X \to Y$ in $\Xx$, the pullback functor $f^*\colon \Xx_{/Y} \to \Xx_{/X}$ preserves all colimits.
(2) Coproducts are disjoint, i.e. the pullback of $X \to X \sqcup Y$ along $Y \to X \sqcup Y$ is the initial object.
(3) Groupoid objects are effective: for every groupoid object $X_{\bullet}\colon \simp\catop \to \Xx$, the canonical map $X_{\bullet} \to \check{C}_{\bullet}(X_0 \to \abs{X_{\bullet}})$ is an isomorphism in $\Fun(\simp\catop,\Xx)$.

**Theorem:** Let $\Xx$ be a presentable category. Then the following are equivalent:
(1) $\Xx$ is a topos.
(2) Let $\kappa$ be a regular cardinal such that $\Xx$ is $\kappa$-compactly generated and $\Xx^{\kappa}$ is closed under finite limits. Then the colimit-preserving extension $\PSh(\Xx^{\kappa}) \to \Xx$ preserves finite limits.
(3) $X$ satisfies the Giraud axioms.

**Definition:** A small category $\Xx$ is called a *countably topos* if it has finite limits, countable colimits, and the presentable category $\Ind_{\aleph_1}(\Xx)$ is a topos.

**Lemma:** Let $\Yy$ be a small category with finite limits and countable colimits. Then the following are equivalent:
(1) $\Yy$ is a countably topos.
(2) There exists a small category $C$ with finite limits, countable colimits, and a left exact localization$$\PSh(C)^{\aleph_1} \to \Yy.$$(3) The functor $\PSh(\Yy)^{\aleph_1} \to \Yy$ preserves finite limits.
(4) The countable Giraud's axioms are satisfied for $\Yy$:
	(a) Countable colimits are universal,
	(b) Coproducts are disjoint,
	(c) Groupoid objects are effective.
**Proof:** For (1) $\implies$ (3), by assumption $\Ind_{\aleph_1}(\Yy)$ is a topos. We may apply part (2) of the theorem to $\kappa = \aleph_1$ to get the claim.
For $(3) \implies (2)$, take $C = \Yy$. (The right adjoint is given by the Yoneda embedding, which is fully faithful.)
For $(2) \implies (4)$, one first observes that $\PSh(C)^{\aleph_1}$ is a countable topos. It thus remains to observe that the countable Giraud axioms are stable under left exact localizations, which is clear.
$(4) \implies (1)$ is clear: the Giraud axioms for $\Ind_{\aleph_1}(\Yy)$ can be checked in $\Yy$. (To do: add details.)

## The result

The following is the main result of this talk:

**Theorem:** Let $A \in \StRing$ and $n \geq 0$. Then the category$$(\StRing^{n-\et}_{A/})\catop$$is a countably topos.

**Remark:** The category $\StRing^{n-\et}_{A/}$ has finite colimits. It is also small: for an $n$-étale object $A \to B$, the objects $(B/A)_m \in A_{m+1}$ are dualizable for $m \geq n$, hence in particular $\aleph_1$-compact.

We start with the following auxiliary lemma:

**Lemma:** Let $C$ be a small category with finite limits, and let $\PSh(C) \rightleftarrows \Shv(C)$ be a left exact localization. (The notation is suggestive, but we don't assume $\Shv(C)$ is sheaves with respect to a Grothendieck topology!) Assume that $C$ is "subcanonical", meaning that the Yoneda embedding $C \hookrightarrow \PSh(C)$ factors through $\Shv(C)$. Let $\Oo\colon C\catop \to \StRing^{n-\et}_{A/}$ be a finite-colimit-preserving sheaf, meaning that the right Kan extension to $\PSh(C)\catop$ factors through a limit-preserving functor$$\Oo\colon \Shv(C)\catop \to \StRing_{A/}.$$Then the functor$$\Oo\colon (\Shv(C)^{\aleph_1})\catop \to \StRing_{A/}$$factors through $\StRing^{n-\et}_{A/}$, and it preserves finite colimits.

**Proof of Theorem:** Let $C := (\StRing^{n-\et}_{A/})\catop$. This has finite limits. Let $\Oo = \id$. By the lemma, we obtain a finite-colimit-preserving functor$$(\PSh((\StRing^{n-\et}_{A/})\catop)^{\aleph_1})\catop \to \StRing^{n-\et}_{A/}.$$Then w pass to opposites, and apply part (3) of the above lemma to conclude.

**Corollary:** The category $\StRing^{n-\et}_{A/}$ is closed under countable limits in $\StRing_{A/}$.

**Proof of the Lemma:** Consider a morphism $f\colon Y \to X$ between $\aleph_1$-compact objects in $\PSh(C)^{\aleph_1}$. We need to show that the map $\Oo(f)\colon \Oo(X) \to \Oo(Y)$ is $n$-étale. We will use the following strategy:
- We show that $\Oo(f)$ is $n$-suave for all $f$.
- We will show $\Oo$ satisfies a Künneth formula.
In particular, $\Oo$ is compatible with codiagonals, it follows that also all the codiagonals of $\Oo(f)$ are of the form $\Oo(f')$ for some map $f'$, so are all $n$-suave, showing that $\Oo(f)$ is $n$-étale.

**Claim 1:** We show that $\Oo(f)$ is $n$-suave.
We need to show that for each $m \geq n+1$, the map $\Oo(f)^*_{m-1}$ admits a left adjoint, and that the map$$f_{m-1,!}\colon (\Oo(Y)/\Oo(X))^!_m \to \unit$$admits a right adjoint.

*Case 1:* Assume that $X \in C$ is representable. In this case, the object $Y \in \PSh(C_{/X})$ is $\aleph_1$-compact, so can be written as a countable colimit $Y \simeq \colim_{i \in I} Y_i$ of $Y_i \in C_{/X}$. Then we get$$\Oo(Y) \simeq \lim_{i \in I\catop} \Oo(Y_i).$$Notice that each map $\Oo(X) \to \Oo(Y_i)$ comes from a map in $C$, hence by assumption this map is $n$-étale. One can also show that the map $\lim_{i \in I\catop} \Oo(Y_i) \to \Oo(Y_i)$ is $n$-suave. It then follows from composition that also $\Oo(Y) \to \Oo(X)$ is $n$-suave. 

Moreover, we get$$(\Oo(Y)/\Oo(X))^!_m = \colim_{i \in I} (\Oo(Y_i)/\Oo(X))^!_m$$and base change. So this proves the Künneth formula after base change to representables.

*Case 2:* Assume $X$ is general. Then we may consider all maps $X' \to X$ with $X' \in C$. Then sending $X'$ to $(\Oo(X'\times_X Y) / \Oo(X'))^!_m$. One then uses compatibility with base change to show that $\Oo(X) \to \Oo(Y)$ is $n$-suave.

**Claim 2:** The Künneth formula holds.

**Definition:** We define the category of *Gestalten* as $\mathrm{Gest} := \StRing\catop$

We get a notion of an *$n$-étale map* of Gestalten.

**Corollary:** Let $f\colon X \to Y$ be a map in $\Gest$, and let $Y' \to Y$ be an effective epimorphism in $\Gest$. Then $f$ has a property $\Pp_n$ (for $\Pp_n \in \{\text{n-affine}, \text{n-proper}, \text{n-prim}, \text{n-suave}, \text{n-étale}\}$) if and only if $f'$ has property $\Pp_n$.