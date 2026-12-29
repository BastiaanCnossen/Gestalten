# Proof Cartier duality
$\DeclareMathOperator{\Gest}{Gest}\newcommand{\Hhom}{\Hh om}$
## Some recollections

**Definition:** Recall that $(\GL_1)_n$ is the Gestalt over $X$ defined as$$(\GL_1)_n := \Gest_X(\S \otimes \Oo(X)_n),$$where $\S$ is the free commutative group on a single generator. In light of the adjunction $\CMon(\An) \rightleftarrows \CAlg(\Oo(X)_{n+1})$, we see that $(\GL_1)_n$ represents the functor $$\Gest_{/X}\catop \to \An, \qquad Y \mapsto \Oo(Y)^{\times}_n.$$Since this canonically lifts to a functor to $\CGrp(\An)$, $(\GL_1)_n$ is canonically a commutative group in $\Gest_{/X}$.

We similarly define $(\bbA^1)_n := \Gest_X(\Fin^{\simeq} \otimes \Oo(X)_n).$$

**Lemma:** There are isomorphisms of commutative groups $\Omega(\GL_1)_n \simeq (\GL_1)_{n-1}$, and so the sequence $$((\GL_1)_1, (\GL_1)_2, \dots)$$becomes a spectrum object $\GL_1 \in \Sp(\Gest_{/X})$.
**Proof:** $\Omega \Oo(Y)^{\times}_n = \Aut_{\Oo(Y)_n}(\unit) = \End_{\Oo(Y)_n}(\unit)^{\times} = (\Oo(Y)_{n-1})^{\times}.$

**Theorem (Scholze-Stefanich):** For any $M \in \Sp(\Gest_{/X}^{n-\et})$, the functor$$N \mapsto \Hom(N \otimes M, \GL_1)$$on $\Sp(\Gest_{/X})$ is representable by$$M^* = \iHom(M,\GL_1) \qin \Sp(\Gest_{/X}^{n\text{-prop}}).$$Moreover, this induces an equivalence$$\Sp(\Gest_{/X}^{n-\et})\catop \simeq \Sp(\Gest_{/X}^{n\text{n-prop}}).$$Moreover, for all $m,k \geq 0$ such that $m + k \geq n$, we get an equivalence$$(\Oo(M^*_k)/\Oo(X))_{m+k} \simeq (\Oo(M_m)/\Oo(X))_{m+k}^!,$$induced by a form of Fourier--Makkai transform.

The goal of today is to explain the proof of this theorem.

## The proof

The key computation is the following:

**Theorem:** Let $X = \Gest(A)$, and $G \in \CGrp(\Gest_{/X}^{n\text{-suave}}).$ Then the functor$$\Gest_{/X}\catop \to \An, \quad Y \mapsto \Hom_{\CGrp(\Gest_{/Y})}(G \times_X Y, (\GL_1)_n).$$Then this is represented by the following $n$-affine Gestalt over $X$:$$\Gest_X(\Oo(G)/A)^!_n).$$A similar statement holds for $(\GL_1)_n$ replaced by $(\bbA^1)_n$, and $G \in \CMon(\Gest_{/X}^{n\text{-suave}}).$

We will give a proof of this below.

**Remark:** As mentioned last time, the functor $(\Oo(-)/A)^!_n\colon \Gest_{/X}^{n\text{-suave}} \to A_{n+1}$ is canonically symmetric monoidal. In particular, $(\Oo(-)/A)^!_n$ gets a symmetric monoidal structure.

**Definition:** We write $\Hhom(M,(\GL_1)_n) := \Gest_X(\Oo(G)/A)^!_n)$ for the representing object in the previous theorem. 

Note that this is canonically a commutative group, and as such it represents the functor $G' \mapsto \Hom(G \otimes G', (\GL_1)_n).$ In other words: $\Hhom(M,(\GL_1)_n)$ is the internal hom in commutative groups in $\Gest_{/X}$.

From this theorem, we can already deduce the following:
**Corollary:** If $G \in \CGrp(\Gest_{/X})$ is eventually suave, then $\Hhom(G, (\GL_1)_n)$ exists for all $n$. Also, if $M \in \Sp(\Gest_{/X})$ such that each $M_n$ is eventually suave, then $$M^* = \Hhom(M,\GL_1)$$exists.
**Proof:** First assume that $G$ is $n$-suave. Then the first statement holds for all $m \geq n$ by the theorem. By taking loops, we also get the claim for $m < n$. For the spectral statement, we use that$$\tau_{\geq 0} \Hom(M,\GL_1) = \lim_n \Hhom(M_n,(\GL_1)_n).$$

We now prove the theorem.

**Proof of theorem:** Note that the $\bbA^1$-statement implies the $\GL_1$-statement by passing to units. So we prove the $\bbA^1$-statement.

First, let $H$ be an $n$-suave Gestalt over $X$. Then for a map $f\colon Y \to X$, we compute$$\Hom_{\Gest_{/Y}}(H \times_X Y, (\bbA^1)_n) \simeq \Oo(H \times_X Y)^{\simeq, \aleph_1}_n \simeq \Hom_{\Oo(Y)_{n+1}}(\unit, (\Oo(H \times_X Y)/\Oo(Y))_n) \simeq \Hom((\Oo(H \times_X Y)/\Oo(Y))_n^!,\unit).$$Now, recall that the assignment $(\Oo(-)/\Oo(-))^!_n$ commutes with base change along $n$-suave maps, and so we get$$\Hom((\Oo(H \times_X Y)/\Oo(Y))_n^!,\unit) = \Hom(f^*_n(\Oo(H)/\Oo(X))_n^!,\unit) = \Hom((\Oo(H)/\Oo(X))^!_n, (\Oo(Y)/\Oo(X))_n).$$
Now, if $H = G \in \CMon(\Gest_{/X}^{n\text{-suave}})$ is a commutative monoid, then one can deduce that$$\Hom_{\CGrp(\Gest_{/Y})}(G \times_X Y, (\bbA^1)_n) \simeq \Hom_{\CAlg(\Oo(X)_{n+1})}((\Oo(G)/\Oo(X))^!_n, (\Oo(Y)/\Oo(X))_n).$$This concludes the proof.



So, we have seen we can construct the spectral dual from the non-spectral dual. But perhaps it is not clear how to give a direct description of this spectral dual. We will now see that in the limit expressing the spectral dual, we may see the various stages as iteratively fixing the $n$-affinizations of the spectral dual.

**Theorem:** Consider $M \in \Sp(\Gest_{/X})$ and $X \in \Gest(A)$. Assume that for all $k \geq n$, the map $* \to M_{k+1}$ is $k$-suave. (Note that this implies $M_k$ is $k$-suave.) Then $M_0^*$ is $n$-prim, and the natural map$$M_0^* \to \Hhom((M_n),(\GL_1)_n) = \Gest_X(\Oo(M_n)/A)_n^!)$$exhibits its target as the $n$-affinization of its source.

This follows from:

**Lemma:** Consider $G \in \CGrp(\Gest_{/X})$ and assume that $G$ is $(n+1)$-suave and that the unit $i\colon * \to G$ is $n$-suave (hence $G' := \Omega G$ is $n$-suave.) Then $\Hhom(G,(\GL_1)_{n+1})$ is $n$-prim, and the map$$\Hhom(G,(\GL_1)_{n+1}) \xrightarrow{\Omega} \Hhom(G',(\GL_1)_n)$$exhibits its target as an $n$-affinization of its source.
**Proof:** Recall that the target is the $n$-affine Gestalt $\Gest_X(\Oo(G')/A)_n^!)$ and the source is the $(n+1)$-affine Gestalt $\Gest_X((\Oo(G)/A)^!_n)$. We thus need to show:
(1) The map $\unit \to (\Oo(G)/A)^!_{n+1}$ in $A_{n+2}$ admits a right adjoint;
(2) The map $(\Oo(G')/A)^!_n \to \End_{(\Oo(G)/A)^!_{n+1}}(\unit)$ is an isomorphism.
For (1), note that the map $\unit \to (\Oo(G)/A)^!_{n+1}$ is obtained by applying $f_{n+1,\sharp}$ to the map $i_{n,!}\colon (\Oo(*)/\Oo(G))^!_{n+1} \to \unit$ in $\Oo(G)_{n+2}$. (Here $f\colon G \to *$.) Since $i$ is assumed to be $n$-suave, the map $i_{n,!}$ admits a right adjoint $i_n^!$. Since $f_{n+1,\sharp}(-)$ preserves adjunctions, this gives primness.
For (2), we can now use (1) to compute the endomorphisms of the unit in $(\Oo(G)/A)^!_{n+1}$ in $A_{n+1} \in \End_{A_{n+1}}(\unit)$ as the composite$$\unit \xrightarrow{f_{n+1,\sharp}(i_{n,!})} (\Oo(G)/A)^!_{n+1} \xrightarrow{f_{n+1,\sharp}(i_{n}^*)} \unit.$$Since $\Hom(-,\unit)$ acts as the identity on the unit, we may alternatively compute this composite as$$\unit \xrightarrow{f_{n+1,*}(i_{n,\sharp})} (\Oo(G)/A)_{n+1} \xrightarrow{f_{n+1,*}(i_{n}^*)} \unit.$$Note that $f_{n+1,*}(i_n^*i_{n,\sharp}) = f_{n+1,*}(g_{n,\sharp}g_n^*)$, using the pullback square$$\begin{CD} G' @>g>> * \\
@VgVV & @VViV \\
* @>>i> G.\end{CD}$$But the map $g_{n,\sharp}g_n^*\colon \unit \to \unit$ in $A_{n+2}$ is precisely $g_{n,\sharp}(\unit) = (\Oo(G')/)A)^!_n \in A_{n+1} = \End_{A_{n+2}}(\unit).$ This finishes the proof.

## Continuing the proof

Now, consider $M \in \Sp(\Gest_{/X}^{n-\et}).$ Apply the previous theorem to $\Omega^kM$ for all $k$ to deduce that the map $M_k^* \to X$ is $n$-prim. It remains to show that it is in fact $n$-proper. Now, the diagonal of $M_k^*$ is a base change of the zero-section $* \to M_k^*$: the for any group $G$, the composite $G \xrightarrow{\Delta} G \times G \xrightarrow{\mathrm{shear}} G \times G$ is $(\id, e)$, which is a base change of $* \to G$.

So the higher diagonals are base changed from zero sections of $\Omega^nG$. (Note that the diagonal of the zero-section of $G$ is the zero section of $\Omega G$.)

**Proposition:** In the situation of the previous theorem, the map $* \to M_1^*$ is $(n+1)$-prim.
**Proof:** Let us assume $n = 0$. For $m \geq 1$, consider the map $i^*_{n-1}\colon (\Oo(M_1^*)/A)_m \to \unit$ in $A_{m+1}$. We will show that this map has a right adjoint. As we saw before, this is identified with the composite $f_{m-1,!}\colon (\Oo(M_{m-1})/A)^!_m \to \unit$, where $f\colon M_{m-1} \to X$. Since $f$ is $(m-1)$-suave, the functor $f_{m-1,!}$ admits a right adjoint $f^!_{m-1}$. It follows that also $i^*_{m-1}$ admits a right adjoint $i_{m-1,*}$ in $A_{m+1}$ for each $m \geq 1$. However, we need this right adjoint in $\Oo(M_1^*)_{m+1}$!

Consider the map $\id \to i_{m,*}i_m^*$ in $\End_{A_{m+2}}((\Oo(M_1^*)/A)_{m+1})$. This is sent to the map $i^*_{m-1}\colon \unit \to i_{m,*}\unit$ in $\Oo(M_1^*)_{m+1}$ after applying $\Hom(\unit,-)$. So it suffices to show that the unit map has a right adjoint.

Consider the map $$\Oo(M_m \times M_m)_{m+1} \to \End_{A_{m+2}}((\Oo(M_m)/A)^!_{m+1})$$sending $K$ to the composite$$(\Oo(M_m)/A)^!_{m+1} \xrightarrow{p_m^!} (\Oo(M_m \times M_m)/A)^!_{m+1} \xrightarrow{- \otimes K} (\Oo(M_m \times M_n))^!_{m+1} \xrightarrow{q_{m,!}} (\Oo(M_m)/A)^!_{m+1},$$
where $p,q\colon M_m \times M_m \to M_m$ are the two projections. Here, the tensoring $- \otimes K$ exists because $(\Oo(M_m \times M_m)/A)^!_{m+1}$ is the image of the unit under the left adjoint $\Oo(M \times M)_{m+2} \to A_{m+2}$, so the endomorphisms $\Oo(M_m \times M_m)_{m+1} = \End_{\Oo(M \times M)_{m+2}}(\unit)$ acts on this object.

Now one computes that the map $\Delta_{f,m-1,!}$ in $\Oo(M_m \times M_m)_{m+1}$ is sent to the unit $\id \to f_m^!f_{m,!}$. So to prove the claim, it remains to show that $\Delta_{f,m-1,!}$ admits a right adjoint. But this follows from the fact that $* \to M_{m-1}$ is $(m-1)$-suave.

**Corollary:** Given $M \in \Sp(\Gest_{/X}^{n-\et})$, we have $M^* \in \Sp(\Gest_{/X}^{n\text{-prop}}).$

In fact, the argument dualizes, which implies:

**Proposition:** Given $M \in \Sp(\Gest_{/X}^{n\text{-prop}})$, we have $M^* \in \Sp(\Gest_{/X}^{n-\et}).$

**Proof of Main Theorem:** Consider $M \in \Sp(\Gest_{/X}^{n-\et})$. Then $M^*$ is representable and lies in $\Sp(\Gest_{/X}^{n\text{-prop}}).$ Moreover, we have$$(\Oo(M_k)/\Oo(X))^!_{m+k} \cong (\Oo(M^*_m)/\Oo(X))_{m+k}.$$
To conclude, it suffices to show that the canonical map $M \to (M^*)^*$ is an isomorphism. But for $m + k > n+1$, we have$$(\Oo(M_k^{**})/A)_{m+k} \cong (\Oo(M_m^*)/A)_{m+k)} \cong (\Oo(M_k)/A)_{m+k}.$$