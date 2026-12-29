# Cartier duality

Today we will introduce the statement of Cartier duality and give many examples. The proof will be given next week.
## 1. Some examples of Cartier duality

Cartier duality is some kind of Fourier duality, so we start by recalling that.

**Example 1 (Fourier):** Recall that there is an isomorphism of Hilbert spaces$$L^2(S^1) \cong L^1(\Z).$$A generator $(a_n)$ on the right is sent to the function $\sigma_n a_n \exp(2 \pi i n x)$, where we represent $S^1 = \R/\Z$. In the other direction, we use the map$$f(x) \mapsto \int_{S^1} f(x) \exp(-2\pi n x)dx.$$
This admits a version at the categorical level: there is an equivalence of categories$$\Rep^{f.d., cont.}(S^1) \simeq \bigoplus_{n \in \Z} \Vect^{f.d.}(\C),$$where we send $f$ to $(V_n)$ where $$V_n = \{v \in V \mid f(t)\cdot v = t^n v \text{ for all } t \in S^1\}.$$This is even a symmetric monoidal equivalence, where the right-hand side carries the Day convolution and the left-hand side carries the pointwise monoidal structure. 
We may heuristic think of the right-hand side as sheaves on $\Z$, whereas the left-hand side is sheaves on $*/S^1$.

**Example 2 (Algebraic version):** Let $R$ be a commutative (static) ring, and set$$\bbG_{m,R} := \Spec(R[t^{\pm}]).$$We have$$\Oo(\bbG_{m,R}) \cong \bigoplus_{n \in \Z} R = \{(a_n) \mid \text{ finite support}\},$$where $(a_n)$ corresponds to $\sigma_{n \in \Z} a_n t^n \in \Oo(\bbG_{m,R}).$ We may think of the right-hand side as compactly supported global sections on $\Z \times \Spec(R)$.

Again, we have a clear categorification: there is an equivalence$$D_{qc}(*/\bbG_{m,R}) \simeq \prod_{n \in \Z} D_{qc}(\Spec(R)) = D_{qc}(\Z \times \Spec(R)).$$Given an $R$-module with a $\bbG_{m,R}$-action $M$, we may decompose it as a $\Z$-graded $R$-module $M = \bigoplus_{n \in \Z} M_n$, where $M_n$ is the weight $n$ part. More precisely, consider the multiplication map$$m\colon */\bbG_m \times \Z \to */\bbG_m$$induced by $\bbG_m \times\Z \to \bbG_m, (t,n) \mapsto t^n$. Denoting the projections by $p\colon * /\bbG_m \times \Z \to */\bbG_m$ and $q\colon * /\bbG_m \times \Z \to \Z$, and denoting by $\Ll \in D_{qc}(*/\bbG_m)$ the tautological line bundle (i.e. $\bbG_m$ acting on $R$ by multiplication), the equivalence is given by$$D_{qc}(*/\bbG_m) \iso D_{qc}(\Z), \quad M \mapsto q_!(p^*M \otimes m^*\Ll^{-1}),$$with inverse given by$$N \mapsto p_!(q^*N \otimes m^*\Ll).$$
**Note:** In the quasi-coherent six-functor formalism, $q$ is proper, so that $q_! = q_*$.

Let us compute that the result is indeed what we think it is by computing the fibers over some $n \in \Z$. Since everything satisfies base change, see that this fiber is$q_*(M \otimes R(-n)) = (M \otimes R(-n))^{\bbG_{m}}$, which is precisely the weight $n$ part $M_n$.

Dually, there is an equivalence$$D_{qc}(\bbG_{m,R}) \simeq D_{qc}(*/\Z),$$where on the right-hand side we should read $*$ as $\Spec(R)$ and $\Z$ as $\Z \times \Spec(R)$.

There are various similar examples:

- **Cartier duality of finite flat group schemes:** Let $G$ be a finite flap group scheme over $R$. Then $\Oo(G)$ is a Hopf algebra. We define the *Cartier dual* as $G^* := \Spec(\Oo(G)^*) = \mathcal{H}om(G,\bbG_m)$ (the internal hom in fpqc sheaves).
- **Fourier-Mukai**
- **Deligne's $\ell$-adic Fourier transform**

All these examples suggest a question: Is there a general form of Cartier duality for Gestalten?

## 2. Cartier duality for Gestalten

From now on, we fix some base Gestalt $X$. The objects we study for this duality are spectrum objects:$$\Sp(\Gest_{/X}) := \{(M_0,M_1, \dots) \mid M_k \in \CGrp(\Gest_{/X}), M_k \iso \Omega(M_{k+1})\}.$$We will often restrict to the subcategory $\Sp(\Gest^{n-\et}_{/X})$ where each $M_k$ is $n$-étale over $X$.

**Remark:** Equivalently, this is the category of $\aleph_1$-compact objects in the category of sheaves of spectra on the topos $\Ind_{\aleph_1}(\Gest^{n-\et}_{/X}).$

**Definition:** There exists a canonical object$$\GL_1 \in \Sp(\Gest_{/X})$$which represents the functor$$Y \mapsto (\Oo(Y)_0^{\times}, \Oo(Y)_1^{\times}, \dots),$$where $\Oo(Y)^{\times}_n$ is the subanima of invertible objects in $\Oo(Y)_n$, which is a commutative group with the inherited tensor product. Note that $\Omega(\Oo(Y)^{\times}_{n+1})$ is the subanima of $\Hom_{\Oo(Y)_{n+1}}(\unit, \unit) \simeq \Oo(Y)_n$ spanned by the invertible endomorphisms. But the monoidal structure on $\Oo(Y)_n$ coming from the composition of morphisms agrees with the symmetric monoidal structure inherited from $\Oo(Y)_{n+1}$, so such an endomorphism is invertible precisely if the corresponding object of $\Oo(Y)_n$ is invertible.

**Theorem (Scholze-Stefanich):** For every $M \in \bigcup_n \Sp(\Gest_{/X}^{n-\et})$, the functor$$\Sp(\Gest_{/X})\catop \to \An, \qquad N \mapsto \Hom(N\otimes M, \GL_1)$$is representable by an object$$M^* := \Hh om(M,\GL_1) \in \bigcup_n \Sp(\Gest_{/X}^{n-\et}).$$Moreover, for every $n \geq 0$, $(-)^*$ induces an equivalence$$\Sp(\Gest^{n-\et}_{/X}) \simeq \Sp(\Gest^{n-\mathrm{prop}}_{/X})\catop.$$(Since $n$-proper maps are $(n+1)$-étale, this then gives a self-equivalence of $\bigcup_n \Sp(\Gest_{/X}^{n-\et})$)

Moreover, for every $M \in \bigcup_n \Sp(\Gest_{/X}^{n-\et})$, all $m \geq n$ and $0 \leq k \leq m$, there is an equivalence$$(\Oo(M_k)/\Oo(X))^!_m \simeq (\Oo(M^*_{m-k})/ \Oo(X))_m,$$given explicitly by some Fourier transform. (Note: for all $m > n$, the left-hand side is $\Oo(M_k)/\Oo(X)$ by ambidexterity.)

**Remark:** All dualities from before (except the $L^2$ example) are instances of this, e.g. the (connective) spectrum object $\Z$ and $\bbG_m = \Gest_X(\S[t^{\pm}])$ over $X = \Gest(\D(\S))$ are Cartier dual to each other.

**Remark**: For $m > n$, the object $(\Oo(M_k)/\Oo(X))^1_m$ is dualizable. The above equivalence is induced from the canonical invertible object in$$(\Oo(M_{n-k}^*)/\Oo(X))_m \otimes (\Oo(M_k)/\Oo(X))_m \cong (\Oo(M^*_{n-k} \times M_k)/\Oo(X))_m$$coming from $M^*_{m-k} \otimes M_k \to (\GL_1)_m$.

**Corollary:** For all $M \in \bigcup_{n \geq 0} \Sp(\Gest^{n-\et}_{/X})$, the biduality map $M \to (M^*)^*$ is an isomorphism.

**Remark:** Note that we have no finiteness conditions on $M$! For example, $\bigoplus_{\N} \F_p$ is 0-étale, so we get a 0-proper $\prod_{\N} \F_p$, which is therefore 1-étale. So $\bigoplus_{\N} \prod_{\N} \F_p$ is 1-étale, and so $\prod_{\N} \oplus_{\N} \F_p$ is 2-étale.

## 3. Recovering the classical examples

Consider $\GL_1 \in \Sp(\Gest_{/X})$. For each $n \geq 0$ we obtain a commutative group $(\GL_1)_n$ in $\Gest_{/X}$, namely the one representing the functor$$X \mapsto \Oo(X)^{\times}_n \qin \CGrp(\An) \simeq D_{\geq 0}(\S),$$which is a subset of $$(\bbA^1)_n : X \mapsto \Oo(X)^{\simeq, \aleph_1}_n \qin \CMon(\An).$$**Theorem:** Let $X = \Gest(A)$. Let $G \in \CGrp(\Gest_{/X})$ such that $G$ is $n$-suave. Then the internal hom$$\Hh om_{\CGrp}(G,(\GL_1)_n)$$is representable by the $n$-affine Gestalt$$\Gest((\Oo(G)/A)^!_n).$$More generally, for all $G \in \CMon(\Gest_{/X})$, we have$$\Hh om_{\CMon(\Gest_{/X})}(G,(\bbA^1)_n) \simeq \Gest_X((\Oo(G)/A)^!_n).$$ Here the commutative algebra structure on $(\Oo(G)/A)^!_n$ is given as follows. There is a symmetric monoidal functor$$(\Gest^{n-suave}_{/X},\times) \to A_{n+1}, \qquad Y \mapsto (\Oo(Y)/A)^!_n.$$This is a symmetric monoidal functor:
- As a left adjoint of the pullback, it carries a canonical oplax symmetric monoidal structure
- By the Künneth formula for those left adjoints, the oplax structure maps are isomorphisms, hence this is an actual symmetric monoidal functor.
In particular, we obtain a functor$$\CMon(\Gest^{n-suave}_{/X}) \simeq \CAlg(\Gest^{n-suave}_{/X},\times) \to \CAlg(A_{n+1})$$on commutative algebras, giving a commutative algebra structure on $(\Oo(G)/A)^!_n$ induced by the group structure on $G$.

**Proposition:** Let $G \in \CGrp(\Gest_{/X})$ be n-suave, such that $BG = */G$ is $(n+1)$-affine. Then $G^* \in \Sp(\Gest_{/X})$ is $(-n)$-connective, and is determined by$$G^*_n = \Hh om_{\CGrp(\Gest_{/X})}(G, (\GL_1)_n) = \Gest((\Oo(G)/A)_n^!).$$
**Example:** Let $X = \Gest(\D(R)),$ and let $G = \Z = \bigsqcup_{\Z} X$, with commutative group structure inherited from $\Z$. (This corresponds to the ring $\prod_{\Z}R$.) This is $0$-étale, and in particular 0-suave, with homology$$(\Oo(G)/R)^!_0 = \bigoplus_{\Z}R \qin \D(R).$$To see this, recall that $n$-suave maps of Stefanich rings are stable under countable limits, and the assignment $B \mapsto (B/A)^!_m \in A_{m+1}$ (for $m \geq n$) maps limits to colimits.

The commutative algebra structure is given by the effect of $0: * \to \Z$ and $\Z^2 \xrightarrow{+} \Z$ on indexing sets:$$R = \bigoplus_{*} R \to \bigoplus_{\Z} R, \qquad \bigoplus_{\Z}R \otimes \bigoplus_{\Z}R \cong \bigoplus_{\Z^2}G \to \bigoplus_{\Z} R.$$We thus see that $\Oo(\bbG_{m,R})_0 = R[t^{\pm 1}].$

**Example:** Let $G$ be a finite flat group scheme over $R$. By classical algebraic geometry, this is a local complete intersection ring, hence $0$-suave. Taking $n = 0$, and using that $\Oo(G)$ is finitely generated projective, we get $$(\Oo(G)/A)^!_0 = \Oo(G)^* = \Oo(G^*).$$

## 4. Brown-Comenetz duality

Let $X = \Gest(\D(\C)), and consider the spectrum $\GL_1(X) = (\bbC^{\times}, \D(\C)^{\times}, 1\Pr_{\C}^{\times}, \dots).$ We have:
- $\pi_0 = \C^{\times}$
- $\pi_{-1} = \Z (because any $\otimes$-invertible object in $\D(\C)$ is isomorphic to $\C[n]$)
- $\pi_{-2} = 0$ (Stefanich)
- $\pi_{-3} = 0$
- $\pi_{-4} =$ "Witt group".
Higher invertible categories give rise to "invertible TQFTs". There is an expectation that these are classified by the Brown-Comenetz dual $I_{\C^{\times}}$ of $\S$. Hence$$\pi_{-n}I_{\bbC^{\times}} = \Hom(\pi_n\S, \bbC^{\times}).$$
However, this does not match at all. But instead of looking at global sections, you may also interpret this in the topos, by looking at the sheaf $\GL_1$ in Gestalten.

**Corollary:** $\GL_1$ in $\Gest_{/\D(\C)}$ is an internal Brown-Comenetz dual $I_{\bbG_m}$, i.e. we have$\Hh om(\Z,\GL_1) = \bbG_m.$In particular, for all $n > 0$, we have $\pi_{-n}\GL_1 \cong \Hh om(\pi_n\S, \pi_0 \bbG_m).$

